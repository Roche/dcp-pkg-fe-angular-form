jest.mock('../dc-form-generator.service', () => ({
  ODCPFormGeneratorService: class ODCPFormGeneratorServiceMock {}
}));
jest.mock('@open-dcp/form', () => ({
  resolveFormGeneratorDataUrl: jest.fn()
}));

import {resolveFormGeneratorDataUrl} from '@open-dcp/form';
import {DataLoaderClass} from './DataLoader.class';

const mockResolveFormGeneratorDataUrl = jest.mocked(resolveFormGeneratorDataUrl);

type LoaderPrototype = {
  resolveDataUrlTemplate: (rootValue: Record<string, unknown>) => {
    url: string | null;
    isReady: boolean;
    dependencies: {placeholder: string; path: string; value: unknown}[];
  };
};

const rootValue = {
  assessment_root: {
    complaints: {
      health: 'medium'
    },
    commercial_deviations: {
      health: 'poor'
    },
    product_quality: {
      health: 'amber',
      score: null
    }
  }
};

function resolveForControlPath(path: string[]) {
  const context = {
    formEl: {
      FieldSettings: {
        DataUrl:
          '/options?flat=${health}' +
          '&relativeLocal=${./health}' +
          '&relativeParentSibling=${../commercial_deviations.health}' +
          '&root=${$root.assessment_root.complaints.health}'
      }
    },
    getControlPath: () => path
  };

  return (DataLoaderClass.prototype as unknown as LoaderPrototype)
    .resolveDataUrlTemplate.call(context, rootValue);
}

describe('DataUrl placeholder resolution', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('passes the URL, root form value, and control path to the shared resolver', () => {
    const path = [
      'assessment_root',
      'product_quality',
      'score'
    ];
    const resolution = {
      url: '/options?flat=amber&relativeLocal=amber&relativeParentSibling=poor&root=medium',
      isReady: true,
      dependencies: [
        {placeholder: '${health}', path: 'assessment_root.product_quality.health', value: 'amber'},
        {placeholder: '${./health}', path: 'assessment_root.product_quality.health', value: 'amber'},
        {placeholder: '${../commercial_deviations.health}', path: 'assessment_root.commercial_deviations.health', value: 'poor'},
        {placeholder: '${$root.assessment_root.complaints.health}', path: 'assessment_root.complaints.health', value: 'medium'}
      ]
    };
    mockResolveFormGeneratorDataUrl.mockReturnValue(resolution);

    expect(resolveForControlPath(path)).toBe(resolution);
    expect(mockResolveFormGeneratorDataUrl).toHaveBeenCalledWith(
      '/options?flat=${health}&relativeLocal=${./health}&relativeParentSibling=${../commercial_deviations.health}&root=${$root.assessment_root.complaints.health}',
      rootValue,
      path
    );
  });

  it('passes paths with multiple parent traversals to the shared resolver', () => {
    const context = {
      formEl: {
        FieldSettings: {
          DataUrl: '/options?value=${../../../global_target}'
        }
      },
      getControlPath: () => ['root', 'level1', 'level2', 'level3', 'leaf']
    };
    const valueTree = {
      root: {
        global_target: 'ok',
        level1: {
          level2: {
            level3: {
              leaf: null
            }
          }
        }
      }
    };
    const resolution = {
      url: '/options?value=ok',
      isReady: true,
      dependencies: [{placeholder: '${../../../global_target}', path: 'root.global_target', value: 'ok'}]
    };
    mockResolveFormGeneratorDataUrl.mockReturnValue(resolution);

    const result = (DataLoaderClass.prototype as unknown as LoaderPrototype)
      .resolveDataUrlTemplate.call(context, valueTree);

    expect(result).toBe(resolution);
    expect(mockResolveFormGeneratorDataUrl).toHaveBeenCalledWith(
      '/options?value=${../../../global_target}',
      valueTree,
      ['root', 'level1', 'level2', 'level3', 'leaf']
    );
  });
});
