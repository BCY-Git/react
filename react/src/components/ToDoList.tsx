/**
 * ============================================
 * ToDoList 组件 - 显示待办事项列表
 * ============================================
 * 
 * Vue 对比：
 * ```vue
 * <template>
 *   <ul>
 *     <li v-for="todo in todos" :key="todo.id">
 *       <input type="checkbox" :checked="todo.completed" @change="toggleTodo(todo.id)" />
 *       <span :class="{ completed: todo.completed }">{{ todo.text }}</span>
 *       <button @click="deleteTodo(todo.id)">删除</button>
 *     </li>
 *   </ul>
 * </template>
 * <script setup>
 *   const props = defineProps(['todos'])
 *   const emit = defineEmits(['delete', 'toggle'])
 * </script>
 * ```
 * 
 * React 的区别：
 * 1. 使用 map 而不是 v-for
 * 2. 使用 key prop 而不是 :key
 * 3. 通过 props 接收回调函数，而不是 emit
 */

// 定义 Todo 类型（与 App.tsx 中的一致）
interface Todo {
  id: number
  text: string
  completed: boolean
}

// 定义组件的 props 类型
interface ToDoListProps {
  /**
   * 待办事项数组
   * 数据从父组件（App）向下流动到这里
   */
  todos: Todo[]
  
  /**
   * 删除回调函数
   * 当用户点击删除按钮时，调用这个函数通知父组件
   */
  onDelete: (id: number) => void
  
  /**
   * 切换完成状态回调函数
   * 当用户点击复选框时，调用这个函数通知父组件
   */
  onToggle: (id: number) => void
}

function ToDoList({ todos, onDelete, onToggle }: ToDoListProps) {
  /**
   * ============================================
   * 条件渲染
   * ============================================
   * 
   * Vue 对比：
   * Vue: <div v-if="todos.length === 0">暂无待办</div>
   * React: {todos.length === 0 && <div>暂无待办</div>}
   * 
   * React 的条件渲染方式：
   * 1. {condition && <Component>} - 如果 condition 为 true，渲染组件
   * 2. {condition ? <ComponentA> : <ComponentB>} - 三元运算符
   * 3. {condition && <Component> || <OtherComponent>} - 逻辑或
   */
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <p>📋 暂无待办事项，添加一个开始吧！</p>
      </div>
    )
  }

  /**
   * ============================================
   * 列表渲染 - map 方法
   * ============================================
   * 
   * Vue 对比：
   * Vue: <li v-for="todo in todos" :key="todo.id">
   * React: {todos.map(todo => <li key={todo.id}>)}
   * 
   * 为什么需要 key？
   * - React 使用 key 来识别哪些元素改变了
   * - 当列表顺序改变时，key 帮助 React 高效更新 DOM
   * - key 应该是稳定、唯一、可预测的（通常用 id）
   * 
   * 函数式编程：map 方法
   * - map 是数组的高阶函数，不会修改原数组
   * - 对每个元素执行函数，返回新数组
   * - 这是函数式编程的典型模式
   */
  return (
    <ul className="todo-list">
      {todos.map(todo => (
        <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
          {/* 
            ============================================
            复选框 - 受控组件
            ============================================
            
            Vue 对比：
            Vue: <input type="checkbox" :checked="todo.completed" @change="toggleTodo(todo.id)" />
            React: checked 和 onChange 都需要手动绑定
            
            注意：
            - checked 绑定 todo.completed（受控）
            - onChange 调用 onToggle 回调函数
            - 不直接修改 todo.completed，而是通知父组件更新
          */}
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => onToggle(todo.id)}
            className="todo-checkbox"
          />

          {/* 
            ============================================
            待办文本 - 条件样式
            ============================================
            
            Vue 对比：
            Vue: <span :class="{ completed: todo.completed }">{{ todo.text }}</span>
            React: className 使用模板字符串或条件表达式
            
            注意：
            - className 可以接受字符串、对象或数组
            - 这里使用模板字符串动态添加 'completed' 类
          */}
          <span className={`todo-text ${todo.completed ? 'completed' : ''}`}>
            {todo.text}
          </span>

          {/* 
            ============================================
            删除按钮 - 事件处理
            ============================================
            
            Vue 对比：
            Vue: <button @click="deleteTodo(todo.id)">删除</button>
            React: <button onClick={() => onDelete(todo.id)}>删除</button>
            
            注意：
            - onClick 需要传入一个函数
            - 使用箭头函数 () => onDelete(todo.id) 来传递参数
            - 不能直接写 onClick={onDelete(todo.id)}，因为这会立即执行函数
          */}
          <button
            onClick={() => onDelete(todo.id)}
            className="delete-button"
          >
            删除
          </button>
        </li>
      ))}
    </ul>
  )
}

export default ToDoList
