<template>
  <div class="home">
    <Heading :msg="`There's ${itemCount} items`" />
    <ul style="height: 100px;">
      <li v-for="item in items" :key="item">{{ item }}</li>
    </ul>
    <ul style="display: flex; flex-direction: column;gap: 12px;">
      <li>
        <el-button type="primary" @click="resetItems">Reset Items</el-button>
      </li>
      <li>
        <el-button type="primary" @click="popItemImmediatly">Pop Immediately</el-button>  
      </li>
      <li>
        <el-button type="primary" @click="popItemAfterDelay">Pop After Delay (1s)</el-button>
      </li>
    </ul>
  </div>
</template>

<script>
import { mapState, mapGetters, mapMutations, mapActions } from 'vuex'
import Heading from '@/components/Heading.vue'

export default {
  name: 'Home',
  components: {
    Heading
  },
  computed: {
    ...mapState(['items']),
    ...mapGetters(['itemCount'])
  },
  watch: {
    items: {
      handler(val, oldVal) {
        console.log(oldVal + ' --> ' + val)
      }
    }
  },
  methods: {
    ...mapMutations(['resetItems', 'popItemImmediatly']),
    ...mapActions(['popItemAfterDelay']),
  }
}
</script>

<style lang="scss" scoped>
.home {
  font-family: Arial, Helvetica, sans-serif;
  padding: 1em;
  max-width: 240px;
  margin: 0 auto;
  background-color:#eee;
  ul {
    padding-left: 0;
    list-style: none;
  }
  
  button {
    padding: 5px 15px;
    border: none;
    font-size: 16pt;
  }
}
</style>
