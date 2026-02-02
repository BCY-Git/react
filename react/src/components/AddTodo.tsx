import { useState } from 'react'
import type { FormEvent } from 'react'

/**
 * ============================================
 * AddTodo 组件 - 添加待办事项
 * ============================================
 * 
 * Vue 对比：
 * ```vue
 * <template>
 *   <form @submit.prevent="handleSubmit">
 *     <input v-model="inputText" />
 *     <button>添加</button>
 *   </form>
 * </template>
 * <script setup>
 *   const inputText = ref('')
 *   const emit = defineEmits(['add'])
 *   function handleSubmit() {
 *     emit('add', inputText.value)
 *     inputText.value = ''
 *   }
 * </script>
 * ```
 * 
 * React 的区别：
 * 1. 没有 v-model，需要手动管理 input 的 value 和 onChange
 * 2. 没有 emit，通过调用 props 中的回调函数来通知父组件
 * 3. 表单提交需要手动 preventDefault()
 */

// 定义组件的 props 类型
interface AddTodoProps {
  /**
   * 回调函数：当用户添加待办事项时调用
   * 这个函数由父组件（App）传入
   * 
   * Vue 对比：
   * Vue: emit('add', text)
   * React: props.onAdd(text)
   */
  onAdd: (text: string) => void
}

function AddTodo({ onAdd }: AddTodoProps) {
  /**
   * ============================================
   * 受控组件（Controlled Component）
   * ============================================
   * 
   * Vue 对比：
   * Vue: v-model="inputText" 自动双向绑定
   * React: 需要手动实现双向绑定
   * 
   * 受控组件的概念：
   * - input 的 value 由 React 状态控制
   * - onChange 事件更新状态
   * - 这样 React 就完全控制了 input 的值
   * 
   * 为什么叫"受控"？
   * - React 控制着 input 的值，而不是让浏览器原生控制
   * - 这样可以确保状态是单一数据源（Single Source of Truth）
   */
  const [inputText, setInputText] = useState<string>('')

  /**
   * ============================================
   * 处理输入变化
   * ============================================
   * 
   * Vue 对比：
   * Vue: v-model 自动处理，不需要手动写
   * React: 需要手动写 onChange 处理函数
   */
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // e.target.value 是输入框的当前值
    // setInputText 更新状态，触发组件重新渲染
    setInputText(e.target.value)
  }

  /**
   * ============================================
   * 处理表单提交
   * ============================================
   * 
   * Vue 对比：
   * Vue: @submit.prevent 自动阻止默认行为
   * React: 需要手动调用 e.preventDefault()
   */
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    // 阻止表单的默认提交行为（防止页面刷新）
    e.preventDefault()

    // 验证输入：如果为空则不添加
    if (!inputText.trim()) {
      return
    }

    /**
     * ============================================
     * 数据向上流动：调用父组件传入的回调函数
     * ============================================
     * 
     * Vue 对比：
     * Vue: emit('add', inputText.value)
     * React: onAdd(inputText)
     * 
     * 数据流：
     * 1. 用户在子组件（AddTodo）中输入
     * 2. 子组件调用 props.onAdd()，将数据传递给父组件
     * 3. 父组件（App）的 handleAddTodo 函数执行
     * 4. 父组件更新状态（setTodos）
     * 5. 状态更新触发父组件重新渲染
     * 6. 父组件将新状态通过 props 传递给子组件
     * 7. 子组件重新渲染，显示最新数据
     */
    onAdd(inputText)

    // 清空输入框（重置为初始状态）
    setInputText('')
  }

  /**
   * ============================================
   * JSX 返回
   * ============================================
   * 
   * 注意点：
   * - form 的 onSubmit 绑定处理函数
   * - input 的 value 绑定状态，onChange 绑定更新函数
   * - 这就是"受控组件"的完整实现
   */
  return (
    <form onSubmit={handleSubmit} className="add-todo-form">
      <input
        type="text"
        value={inputText}
        onChange={handleInputChange}
        placeholder="输入待办事项..."
        className="todo-input"
      />
      <button type="submit" className="add-button">
        添加
      </button>
    </form>
  )
}

export default AddTodo
