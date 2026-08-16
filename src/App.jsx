import PostList from './components/PostList';

function App() {
  return (
    <div className="app">
      <h1>Redux Async Data</h1>

      <p className="description">
        Завантаження даних з API за допомогою createAsyncThunk
      </p>

      <PostList />
    </div>
  );
}

export default App;