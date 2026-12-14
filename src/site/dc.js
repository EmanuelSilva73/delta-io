import { computed, onBeforeUnmount, onMounted, reactive } from 'vue'

/**
 * Ponte entre a lógica das telas do design e o Vue.
 *
 * Cada página tem uma classe `Component extends DCLogic` com `state`, `setState` e
 * `renderVals()`, que devolve os valores usados no template (`v.nome`). Aqui o `state`
 * vira reativo, `renderVals()` vira um `computed` e os ciclos de vida
 * (`componentDidMount`/`componentWillUnmount`) viram `onMounted`/`onBeforeUnmount`.
 */
export class DCLogic {
  setState(patch) {
    Object.assign(this.state, patch)
  }
}

export function useDCLogic(Component, props) {
  const logic = new Component()
  logic.props = props
  logic.state = reactive(logic.state || {})
  onMounted(() => logic.componentDidMount?.())
  onBeforeUnmount(() => logic.componentWillUnmount?.())
  return computed(() => logic.renderVals())
}
