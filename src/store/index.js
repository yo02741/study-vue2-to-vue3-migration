import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

const defaultItems = () => [1, 2, 3, 4, 5]

const store = new Vuex.Store({
  state: {
    items: defaultItems()
  },
  getters: {
    itemCount: state => state.items.length
  },
  mutations: {
    resetItems (state) {
      state.items = defaultItems()
    },
    popItemImmediatly (state) {
      state.items.pop()
    },
  },
  actions: {
    popItemAfterDelay ({ commit }) {
      setTimeout(() => {
        commit('popItemImmediatly')
      }, 1000)
    }
  }
})

export default store