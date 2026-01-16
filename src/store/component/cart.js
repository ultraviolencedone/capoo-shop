import { getCartList, changeCount, delSelect } from '@/api/cart'
import { Toast } from 'vant'

export default {
  namespaced: true,
  state () {
    return {
      cartTotal: '',
      cartList: []
    }
  },
  mutations: {
    setCartTotal (state, newTotal) {
      state.cartTotal = +newTotal
    },
    setCartList (state, newList) {
      state.cartList = newList
    },
    toggleChecked (state, id) {
      const goods = state.cartList.find(item => item.goods_id === id)
      goods.isChecked = !goods.isChecked
    },
    toggleAllChecked (state, flag) {
      state.cartList.forEach(item => { item.isChecked = flag })
    },
    changeCount (state, { goodsId, goodsNum, goodsSkuId }) {
      const goods = state.cartList.find(item => item.goods_id === goodsId && item.goods_sku_id === goodsSkuId)
      goods.goods_num = goodsNum
    }
  },
  actions: {
    async getCartAction (context) {
      const { data: { cartTotal, list } } = await getCartList()
      list.forEach(item => { item.isChecked = true })
      context.commit('setCartList', list)
      context.commit('setCartTotal', cartTotal)
    },
    async toggleCount (context, obj) {
      const { goodsId, goodsNum, goodsSkuId } = obj
      await changeCount(goodsId, goodsNum, goodsSkuId)
      context.commit('changeCount', { goodsId, goodsNum, goodsSkuId })
    },
    async delSel (context) {
      const cartIds = context.getters.selcartList.map(item => item.id)
      await delSelect(cartIds)
      Toast('删除成功')
      context.dispatch('getCartAction')
    }
  },
  getters: {
    isAllChecked (state) {
      return state.cartList.every(item => item.isChecked === true)
    },
    selcartList (state) {
      return state.cartList.filter(item => item.isChecked)
    },
    selTotal (state, getters) {
      return getters.selcartList.reduce((sum, item) => sum + item.goods_num, 0)
    },
    selPrice (state, getters) {
      return getters.selcartList.reduce((sum, item) => sum + item.goods_num * item.goods.goods_price_min, 0)
    }
  }

}
