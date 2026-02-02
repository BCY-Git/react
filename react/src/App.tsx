import { useState } from 'react'
import './App.css'
import AddTodo from './components/AddTodo'
import ToDoList from './components/ToDoList'

/**
 * ============================================
 * React vs Vue 核心区别（函数式编程 vs 响应式系统）
 * ============================================
 * 
 * Vue 的响应式系统：
 * - Vue 使用响应式代理（Proxy/Object.defineProperty）自动追踪依赖
 * - 数据变化时，Vue 自动更新视图
 * - 模板语法更接近 HTML，指令式编程（v-if, v-for, v-model）
 * 
 * React 的函数式编程：
 * - React 使用函数组件 + Hooks 的方式
 * - 每次状态更新，组件函数会重新执行（重新渲染）
 * - JSX 是 JavaScript 的语法糖，声明式编程
 * - 数据流是单向的：父组件 -> 子组件（通过 props）
 * - 子组件通过回调函数（callback）通知父组件更新状态
 * 
 * ============================================
 * 数据流通原理（状态提升 - Lifting State Up）
 * ============================================
 * 
 * 在 Vue 中，你可能这样写：
 * ```vue
 * <template>
 *   <AddTodo @add="todos.push($event)" />
 *   <ToDoList :todos="todos" @delete="todos.splice($event, 1)" />
 * </template>
 * <script setup>
 *   const todos = ref([])
 * </script>
 * ```
 * 
 * 在 React 中，我们需要：
 * 1. 状态定义在最近的共同父组件（App）
 * 2. 通过 props 向下传递数据（todos）
 * 3. 通过回调函数向上传递事件（onAdd, onDelete）
 * 
 * 数据流：App (状态) -> AddTodo/ToDoList (props) -> 用户操作 -> 回调函数 -> App (更新状态)
 */

// 定义待办事项的类型（TypeScript 类型定义）
interface Todo {
  id: number          // 唯一标识
  text: string        // 待办内容
  completed: boolean   // 是否完成
}

function App() {
  /**
   * ============================================
   * useState Hook - React 的状态管理
   * ============================================
   * 
   * Vue 对比：
   * Vue: const todos = ref([])
   * React: const [todos, setTodos] = useState<Todo[]>([])
   * 
   * 区别：
   * 1. Vue 的 ref 返回一个响应式对象，直接修改 .value 即可
   * 2. React 的 useState 返回 [状态值, 更新函数]，必须通过更新函数修改
   * 3. React 的状态更新是异步的，且会触发组件重新渲染
   * 
   * 为什么必须用 setTodos？
   * - React 需要知道状态变化，才能重新渲染组件
   * - 直接修改 todos.push() 不会触发重新渲染
   * - setTodos 会创建一个新的状态，React 通过对比来决定是否更新
   */
  const [todos, setTodos] = useState<Todo[]>([])

  /**
   * ============================================
   * 添加待办事项 - 回调函数模式
   * ============================================
   * 
   * Vue 对比：
   * Vue: function addTodo(text) { todos.value.push({ id: Date.now(), text, completed: false }) }
   * React: 必须使用 setTodos，创建新数组（不可变性原则）
   * 
   * 函数式编程的核心：不可变性（Immutability）
   * - 不直接修改原数组，而是创建新数组
   * - 好处：更容易追踪变化、调试、实现时间旅行等功能
   */
  const handleAddTodo = (text: string) => {
    // 创建新的待办事项对象
    const newTodo: Todo = {
      id: Date.now(),        // 使用时间戳作为唯一ID
      text: text.trim(),     // 去除首尾空格
      completed: false       // 默认为未完成
    }

    /**
     * 函数式更新模式（推荐）
     * setTodos(prevTodos => [...prevTodos, newTodo])
     * 
     * 为什么用函数式更新？
     * - 如果直接写 setTodos([...todos, newTodo])，在某些情况下可能拿到旧的状态
     * - 函数式更新确保拿到最新的状态值
     * 
     * 展开运算符 ... 的作用：
     * - 创建原数组的浅拷贝
     * - 然后添加新元素
     * - 这是函数式编程中"不可变性"的体现
     */
    setTodos(prevTodos => [...prevTodos, newTodo])
  }

  /**
   * ============================================
   * 删除待办事项
   * ============================================
   * 
   * Vue 对比：
   * Vue: function deleteTodo(id) { todos.value = todos.value.filter(t => t.id !== id) }
   * React: 同样使用 filter 创建新数组
   */
  const handleDeleteTodo = (id: number) => {
    /**
     * filter 方法返回新数组，不修改原数组
     * 这是函数式编程的典型模式
     */
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id))
  }

  /**
   * ============================================
   * 切换完成状态
   * ============================================
   * 
   * Vue 对比：
   * Vue: function toggleTodo(id) { 
   *   const todo = todos.value.find(t => t.id === id)
   *   todo.completed = !todo.completed
   * }
   * 
   * React: 必须创建新对象，不能直接修改原对象
   */
  const handleToggleTodo = (id: number) => {
    /**
     * map 方法：遍历数组，对每个元素执行函数，返回新数组
     * 如果 id 匹配，创建新对象（展开原对象，覆盖 completed 属性）
     * 如果不匹配，返回原对象
     */
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }  // 创建新对象，修改 completed
          : todo                                      // 保持原对象不变
      )
    )
  }

  /**
   * ============================================
   * 计算属性（统计信息）
   * ============================================
   * 
   * Vue 对比：
   * Vue: const total = computed(() => todos.value.length)
   * React: 直接在渲染时计算（或者用 useMemo 优化）
   * 
   * 注意：这些计算会在每次渲染时执行
   * 如果计算复杂，可以使用 useMemo Hook 进行优化
   */
  const totalTodos = todos.length
  const completedTodos = todos.filter(todo => todo.completed).length
  const remainingTodos = totalTodos - completedTodos

  /**
   * ============================================
   * JSX 渲染 - 声明式 UI
   * ============================================
   * 
   * Vue 对比：
   * Vue: <template>...</template>
   * React: return JSX（本质是 JavaScript）
   * 
   * JSX 的特点：
   * - className 而不是 class（因为 class 是 JavaScript 关键字）
   * - 事件处理：onClick 而不是 @click
   * - 条件渲染：{condition && <div>} 或 {condition ? <div> : <div>}
   * - 列表渲染：{todos.map(todo => <div key={todo.id}>)}
   */
  return (
    <div className="app-container">
      <h1>📝 React TodoList 学习案例</h1>
      
      {/* 统计信息 */}
      <div className="stats">
        <div className="stat-item">
          <span className="stat-label">总计：</span>
          <span className="stat-value">{totalTodos}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">已完成：</span>
          <span className="stat-value completed">{completedTodos}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">待完成：</span>
          <span className="stat-value remaining">{remainingTodos}</span>
        </div>
      </div>

      {/* 
        ============================================
        组件通信：通过 props 传递数据和回调函数
        ============================================
        
        Vue 对比：
        Vue: <AddTodo @add="handleAddTodo" />
        React: <AddTodo onAdd={handleAddTodo} />
        
        区别：
        - Vue 使用 @ 或 v-on 绑定事件
        - React 使用 props 传递函数，函数名可以自定义（通常以 on 开头）
        - React 中，子组件通过调用 props.onAdd() 来触发父组件的函数
      */}
      <AddTodo onAdd={handleAddTodo} />

      {/* 
        传递 todos 数组和两个回调函数
        - todos: 数据（向下流动）
        - onDelete: 删除回调（向上流动）
        - onToggle: 切换回调（向上流动）
      */}
      <ToDoList
        todos={todos}
        onDelete={handleDeleteTodo}
        onToggle={handleToggleTodo}
      />
    </div>
  )
}

export default App
