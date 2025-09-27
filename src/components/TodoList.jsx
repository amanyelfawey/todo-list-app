import { Container, Row, Col, Card, Button, Alert } from 'react-bootstrap';
import { FaList, FaSearch, FaTrash } from 'react-icons/fa';
import { useTodo } from '../contexts/TodoContext';
import TodoItem from './TodoItem';

const TodoList = () => {
  const { todos, allTodos, clearCompleted, stats } = useTodo();

  if (allTodos.length === 0) {
    return (
      <Container>
        <Row>
          <Col>
            <Card className="text-center py-5">
              <Card.Body>
                <FaList size={64} className="text-muted mb-3" />
                <h3 className="text-muted">No tasks yet</h3>
                <p className="text-muted">Add your first task above to get started!</p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    );
  }

  if (todos.length === 0) {
    return (
      <Container>
        <Row>
          <Col>
            <Card className="text-center py-5">
              <Card.Body>
                <FaSearch size={64} className="text-muted mb-3" />
                <h3 className="text-muted">No tasks found</h3>
                <p className="text-muted">Try adjusting your search or filter criteria.</p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    );
  }

  return (
    <Container>
      <Row>
        <Col>
          <Card className="shadow-sm">
            <Card.Header className="bg-body border-bottom">
              <div className="d-flex justify-content-between align-items-center">
                <h5 className="mb-0">
                  <FaList className="me-2" />
                  Your Tasks
                </h5>
                {stats.completed > 0 && (
                  <Button 
                    variant="outline-danger"
                    size="sm"
                    onClick={clearCompleted}
                    title="Clear all completed tasks"
                  >
                    <FaTrash className="me-1" />
                    Clear Completed ({stats.completed})
                  </Button>
                )}
              </div>
            </Card.Header>
            <Card.Body className="p-0">
              <div className="todo-scroll">
                {todos.map(todo => (
                  <TodoItem key={todo.id} todo={todo} />
                ))}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default TodoList;
