import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import {
  getArtistList,
  getBanner,
  getHotRecommend,
  getNewAlbum,
  getPlaylistDetail
} from '../service/recommend'

// 获取banner数据的异步action
export const fetchBannerDataAction = createAsyncThunk('banners', async () => {
  const res = await getBanner()

  // console.log(res.banners)
  return res.banners
})
// 获取热门推荐数据的异步action
export const fetchHotRecommendAction = createAsyncThunk(
  'hotRecommend',
  async () => {
    // 获取8条热门推荐数据
    const res = await getHotRecommend(8)

    // console.log(res.result)
    return res.result
  }
)
// 获取新碟上架数据的异步action
export const fetchNewAlbumAction = createAsyncThunk('newAlbums', async () => {
  const res = await getNewAlbum()
  // console.log(res.albums)
  return res.albums
})
// 获取榜单数据 飙升榜 新歌榜 原创榜
const rankingIds = [19723756, 3779629, 2884035]
export const fetchRankingDataAction = createAsyncThunk('ranking', async () => {
  // 将三个结果都拿到，放到一个数组中管理，获取到所有结果后进行dispatch操作，保证获取到的结果有正确的顺序
  const promises: Promise<any>[] = []
  for (const id of rankingIds) {
    promises.push(getPlaylistDetail(id))
  }
  const rankings = await Promise.all(promises)
  // console.log(rankings)
  // 获取需要的playlist部分
  const playlists = rankings.map((item) => item.playlist)
  // console.log(playlists)
  return playlists
})
// 获取入驻歌手数据
export const fetchArtistListAction = createAsyncThunk('artists', async () => {
  const res = await getArtistList(5)
  console.log(res.artists)
  return res.artists
})

interface IRecommendState {
  banners: any[]
  hotRecommend: any[]
  newAlbums: any[]
  rankings: any[]
  artists: any[]
}
const initialState: IRecommendState = {
  banners: [],
  hotRecommend: [],
  newAlbums: [],
  rankings: [],
  artists: []
}
const recommendSlice = createSlice({
  name: 'recommend',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // 处理fetchBannerDataAction
      .addCase(fetchBannerDataAction.pending, () => {
        console.log('fetchBannerDataAction pending')
      })
      .addCase(fetchBannerDataAction.fulfilled, (state, action) => {
        state.banners = action.payload
      })
      .addCase(fetchBannerDataAction.rejected, () => {
        console.log('fetchBannerDataAction rejected')
      })
      // 处理 fetchHotRecommendAction
      .addCase(fetchHotRecommendAction.pending, () => {
        console.log('fetchHotRecommendAction pending')
      })
      .addCase(fetchHotRecommendAction.fulfilled, (state, action) => {
        state.hotRecommend = action.payload
      })
      .addCase(fetchHotRecommendAction.rejected, () => {
        console.log('fetchHotRecommendAction rejected')
      })
      // 处理 fetchNewAlbumAction
      .addCase(fetchNewAlbumAction.pending, () => {
        console.log('fetchNewAlbumAction pending')
      })
      .addCase(fetchNewAlbumAction.fulfilled, (state, action) => {
        state.newAlbums = action.payload
      })
      .addCase(fetchNewAlbumAction.rejected, () => {
        console.log('fetchNewAlbumAction rejected')
      })
      // 处理 fetchRankingDataAction
      .addCase(fetchRankingDataAction.pending, () => {
        console.log('fetchRankingDataAction pending')
      })
      .addCase(fetchRankingDataAction.fulfilled, (state, action) => {
        state.rankings = action.payload
      })
      .addCase(fetchRankingDataAction.rejected, () => {
        console.log('fetchRankingDataAction rejected')
      })
      // 处理fetchArtistListAction
      .addCase(fetchArtistListAction.pending, () => {
        console.log('fetchArtistListAction pending')
      })
      .addCase(fetchArtistListAction.fulfilled, (state, action) => {
        state.artists = action.payload
      })
      .addCase(fetchArtistListAction.rejected, () => {
        console.log('fetchArtistListAction rejected')
      })
  }
})

export default recommendSlice.reducer
