import {BaseRecord, DataProvider, GetListParams, GetListResponse} from "@refinedev/core";
import {MOCK_SUBJECTS} from "@/constants";

export const dataProvider: DataProvider = {
  getList: async <TData extends BaseRecord = BaseRecord>({ resource }: GetListParams):
  Promise<GetListResponse<TData>> => {
    if (resource != 'subjects'){
      return { data: [] as TData[], total: 0 }
    }
    
    // In a real mock provider, we would apply filtering and sorting here.
    // For now, we return the mock data as is.
    return  {
      data: MOCK_SUBJECTS as unknown as TData[],
      total: MOCK_SUBJECTS.length
    }
  },

  getOne: async ()=> {throw new Error('This Function is not in mock')},
  create: async ()=> {throw new Error('This Function is not in mock')},
  update: async ()=> {throw new Error('This Function is not in mock')},
  deleteOne: async ()=> {throw new Error('This Function is not in mock')},

  getApiUrl: () => ''
}
