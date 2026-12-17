const Index = ({ todos }: { todos: any }) => {
    return (
        <div>   
            <h1>Todo List</h1>
            <ul>
                {todos.map((todo: any) => (
                    <li key={todo.id}>{todo.title}</li>
                ))}
            </ul>
        </div>
    );
}

export default Index;
