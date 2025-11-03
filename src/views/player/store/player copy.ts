import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { getSongDetail, getSongLyric } from '../service/player'
import { ILyric, parseLyric } from '@/utils/parse-lyric'
export const fetchCurrentSongAction = createAsyncThunk(
  'currentSong',
  (id: number, { dispatch }) => {
    // 获取歌曲信息
    getSongDetail(id).then((res) => {
      const song = res.songs?.[0]
      console.log(song)
      // 将获取的歌曲放入到currentSong中
      dispatch(changeCurrentSongAction(song))
    })
    // 获取歌词数据
    getSongLyric(id).then((res) => {
      const lyricString = res.lrc?.lyric
      console.log(lyricString)
      // 对歌词进行解析
      const lyrics = parseLyric(lyricString)
      // 将解析后的歌词放入到lyrics中
      dispatch(changeLyricsAction(lyrics))
      // console.log(lyrics)
    })
  }
)
interface IPlayerState {
  currentSong: any
  lyrics: ILyric[]
  lyricIndex: number
  playSongList: any[]
  playSongIndex: number
}
const initialState = {
  currentSong: {
    // name: '我们的明天',
    // mainTitle: null,
    // additionalTitle: null,
    // id: 2737866000,
    // pst: 0,
    // t: 0,
    // ar: [
    //   {
    //     id: 14930036,
    //     name: '卓沅',
    //     tns: [],
    //     alias: []
    //   }
    // ],
    // alia: [],
    // pop: 100,
    // st: 0,
    // rt: '',
    // fee: 8,
    // v: 38,
    // crbt: null,
    // cf: '',
    // al: {
    //   id: 282122432,
    //   name: '我们的明天',
    //   picUrl:
    //     'https://p1.music.126.net/wtKXUcDpLvbgqQFABEr1BA==/109951171897343667.jpg',
    //   tns: [],
    //   pic_str: '109951171897343667',
    //   pic: 109951171897343660
    // },
    // dt: 238247,
    // h: {
    //   br: 320000,
    //   fid: 0,
    //   size: 9531885,
    //   vd: -58058,
    //   sr: 48000
    // },
    // m: {
    //   br: 192000,
    //   fid: 0,
    //   size: 5719149,
    //   vd: -55481,
    //   sr: 48000
    // },
    // l: {
    //   br: 128000,
    //   fid: 0,
    //   size: 3812781,
    //   vd: -53869,
    //   sr: 48000
    // },
    // sq: {
    //   br: 954760,
    //   fid: 0,
    //   size: 28438010,
    //   vd: -58048,
    //   sr: 48000
    // },
    // hr: {
    //   br: 1720369,
    //   fid: 0,
    //   size: 51238530,
    //   vd: -58048,
    //   sr: 48000
    // },
    // a: null,
    // cd: '01',
    // no: 1,
    // rtUrl: null,
    // ftype: 0,
    // rtUrls: [],
    // djId: 0,
    // copyright: 0,
    // s_id: 0,
    // mark: 17716748288,
    // originCoverType: 2,
    // originSongSimpleData: {
    //   songId: 29771231,
    //   name: '我们的明天',
    //   artists: [
    //     {
    //       id: 1038093,
    //       name: '鹿晗'
    //     }
    //   ],
    //   albumMeta: {
    //     id: 3076181,
    //     name: '我们的明天'
    //   }
    // },
    // tagPicList: null,
    // resourceState: true,
    // version: 4,
    // songJumpInfo: null,
    // entertainmentTags: null,
    // awardTags: null,
    // displayTags: null,
    // single: 0,
    // noCopyrightRcmd: null,
    // mv: 0,
    // mst: 9,
    // cp: 0,
    // rtype: 0,
    // rurl: null,
    // publishTime: 0
  },
  lyrics: [],
  lyricIndex: -1,
  playSongList: [
    {
      name: '芽',
      mainTitle: null,
      additionalTitle: null,
      id: 2054265929,
      pst: 0,
      t: 0,
      ar: [
        {
          id: 1030001,
          name: '周深',
          tns: [],
          alias: []
        }
      ],
      alia: [],
      pop: 100,
      st: 0,
      rt: '',
      fee: 0,
      v: 36,
      crbt: null,
      cf: '',
      al: {
        id: 167300989,
        name: '种地吧',
        picUrl:
          'https://p1.music.126.net/w2QxHpwuM-GnJ7t8p1RgfA==/109951168667485245.jpg',
        tns: [],
        pic_str: '109951168667485245',
        pic: 109951168667485250
      },
      dt: 250093,
      h: {
        br: 320001,
        fid: 0,
        size: 10006125,
        vd: -34493,
        sr: 48000
      },
      m: {
        br: 192001,
        fid: 0,
        size: 6003693,
        vd: -31887,
        sr: 48000
      },
      l: {
        br: 128001,
        fid: 0,
        size: 4002477,
        vd: -30196,
        sr: 48000
      },
      sq: {
        br: 896631,
        fid: 0,
        size: 28030271,
        vd: -33897,
        sr: 48000
      },
      hr: {
        br: 1663842,
        fid: 0,
        size: 52014605,
        vd: -34326,
        sr: 48000
      },
      a: null,
      cd: '01',
      no: 2,
      rtUrl: null,
      ftype: 0,
      rtUrls: [],
      djId: 0,
      copyright: 0,
      s_id: 0,
      mark: 536870912,
      originCoverType: 1,
      originSongSimpleData: null,
      tagPicList: null,
      resourceState: true,
      version: 2,
      songJumpInfo: null,
      entertainmentTags: null,
      awardTags: null,
      displayTags: null,
      single: 0,
      noCopyrightRcmd: null,
      mv: 0,
      rtype: 0,
      rurl: null,
      mst: 9,
      cp: 0,
      publishTime: 1676822400000
    },
    {
      name: '我们的明天',
      mainTitle: null,
      additionalTitle: null,
      id: 2737866000,
      pst: 0,
      t: 0,
      ar: [
        {
          id: 14930036,
          name: '卓沅',
          tns: [],
          alias: []
        }
      ],
      alia: [],
      pop: 100,
      st: 0,
      rt: '',
      fee: 8,
      v: 38,
      crbt: null,
      cf: '',
      al: {
        id: 282122432,
        name: '我们的明天',
        picUrl:
          'https://p2.music.126.net/wtKXUcDpLvbgqQFABEr1BA==/109951171897343667.jpg',
        tns: [],
        pic_str: '109951171897343667',
        pic: 109951171897343660
      },
      dt: 238247,
      h: {
        br: 320000,
        fid: 0,
        size: 9531885,
        vd: -58058,
        sr: 48000
      },
      m: {
        br: 192000,
        fid: 0,
        size: 5719149,
        vd: -55481,
        sr: 48000
      },
      l: {
        br: 128000,
        fid: 0,
        size: 3812781,
        vd: -53869,
        sr: 48000
      },
      sq: {
        br: 954760,
        fid: 0,
        size: 28438010,
        vd: -58048,
        sr: 48000
      },
      hr: {
        br: 1720369,
        fid: 0,
        size: 51238530,
        vd: -58048,
        sr: 48000
      },
      a: null,
      cd: '01',
      no: 1,
      rtUrl: null,
      ftype: 0,
      rtUrls: [],
      djId: 0,
      copyright: 0,
      s_id: 0,
      mark: 17716748288,
      originCoverType: 2,
      originSongSimpleData: {
        songId: 29771231,
        name: '我们的明天',
        artists: [
          {
            id: 1038093,
            name: '鹿晗'
          }
        ],
        albumMeta: {
          id: 3076181,
          name: '我们的明天'
        }
      },
      tagPicList: null,
      resourceState: true,
      version: 4,
      songJumpInfo: null,
      entertainmentTags: null,
      awardTags: null,
      displayTags: null,
      single: 0,
      noCopyrightRcmd: null,
      mv: 0,
      mst: 9,
      cp: 0,
      rtype: 0,
      rurl: null,
      publishTime: 0
    },
    {
      name: '我们宿舍的',
      mainTitle: null,
      additionalTitle: null,
      id: 2096445637,
      pst: 0,
      t: 0,
      ar: [
        {
          id: 14588764,
          name: '鹭卓',
          tns: [],
          alias: []
        },
        {
          id: 14930036,
          name: '卓沅',
          tns: [],
          alias: []
        },
        {
          id: 58884305,
          name: '陈少熙',
          tns: [],
          alias: []
        },
        {
          id: 33582671,
          name: '王一珩OneSD',
          tns: [],
          alias: []
        }
      ],
      alia: [],
      pop: 100,
      st: 0,
      rt: '',
      fee: 0,
      v: 37,
      crbt: null,
      cf: '',
      al: {
        id: 178305759,
        name: '我们宿舍的',
        picUrl:
          'https://p2.music.126.net/gYAyQ2pzd491RLMcitRqHQ==/109951169029305744.jpg',
        tns: [],
        pic_str: '109951169029305744',
        pic: 109951169029305740
      },
      dt: 199520,
      h: {
        br: 320000,
        fid: 0,
        size: 7983405,
        vd: -66107,
        sr: 48000
      },
      m: {
        br: 192000,
        fid: 0,
        size: 4790061,
        vd: -63642,
        sr: 48000
      },
      l: {
        br: 128000,
        fid: 0,
        size: 3193389,
        vd: -62581,
        sr: 48000
      },
      sq: {
        br: 1021756,
        fid: 0,
        size: 25482606,
        vd: -66520,
        sr: 48000
      },
      hr: {
        br: 1783891,
        fid: 0,
        size: 44490263,
        vd: -66103,
        sr: 48000
      },
      a: null,
      cd: '01',
      no: 1,
      rtUrl: null,
      ftype: 0,
      rtUrls: [],
      djId: 0,
      copyright: 0,
      s_id: 0,
      mark: 536871040,
      originCoverType: 1,
      originSongSimpleData: null,
      tagPicList: null,
      resourceState: true,
      version: 3,
      songJumpInfo: null,
      entertainmentTags: null,
      awardTags: null,
      displayTags: null,
      single: 0,
      noCopyrightRcmd: null,
      mv: 0,
      rtype: 0,
      rurl: null,
      mst: 9,
      cp: 2713509,
      publishTime: 0
    }
  ],
  playSongIndex: -1
}
const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    changeCurrentSongAction(state, { payload }) {
      state.currentSong = payload
    },
    changeLyricsAction(state, { payload }) {
      state.lyrics = payload
    },
    changeLyricIndexAction(state, { payload }) {
      state.lyricIndex = payload
    }
  }
})
export const {
  changeCurrentSongAction,
  changeLyricsAction,
  changeLyricIndexAction
} = playerSlice.actions
export default playerSlice.reducer
