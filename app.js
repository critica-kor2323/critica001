const { useState, useEffect } = React;

function TodoApp() {
  const [todos, setTodos] = useState([
    { id: 1, text: '리액트로 멋진 투두 리스트 만들기' },
    { id: 2, text: '디자인 예쁘게 다듬기' }
  ]);
  const [inputValue, setInputValue] = useState('');

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;

    const newTodo = {
      id: Date.now(),
      text: inputValue
    };

    setTodos([...todos, newTodo]);
    setInputValue('');
  };

  const handleDeleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="container">
      <h1>My Task Flow</h1>
      
      <form className="input-group" onSubmit={handleAddTodo}>
        <input 
          type="text" 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="새로운 할 일을 입력하세요..."
          autoFocus
        />
        <button type="submit" className="add-btn">Add</button>
      </form>

      {todos.length === 0 ? (
        <div className="empty-state">할 일이 없습니다. 새로운 작업을 추가해보세요!</div>
      ) : (
        <ul>
          {todos.map(todo => (
            <li key={todo.id} className="todo-item">
              <span className="todo-text">{todo.text}</span>
              <button 
                className="delete-btn" 
                onClick={() => handleDeleteTodo(todo.id)}
                title="삭제"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  <line x1="10" y1="11" x2="10" y2="17"></line>
                  <line x1="14" y1="11" x2="14" y2="17"></line>
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<TodoApp />);
