import { useState } from 'react';
import { Row, Col, Form, Button, Badge, InputGroup } from 'react-bootstrap';
import { FaCheckCircle, FaCircle, FaEdit, FaTrash, FaCircle as FaPriority } from 'react-icons/fa';
import { useTodo } from '../contexts/TodoContext';

const TodoItem = ({ todo }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const { updateTodo, deleteTodo, toggleTodo } = useTodo();

  const handleEdit = () => {
    if (editText.trim() && editText !== todo.text) {
      updateTodo(todo.id, { text: editText.trim() });
    }
    setIsEditing(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleEdit();
    } else if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  const getPriorityVariant = (priority) => {
    switch (priority) {
      case 'high': return 'danger';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'secondary';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high': return <FaPriority className="text-danger" />;
      case 'medium': return <FaPriority className="text-warning" />;
      case 'low': return <FaPriority className="text-success" />;
      default: return <FaPriority className="text-secondary" />;
    }
  };

  return (
    <div className={`border-bottom p-3 ${todo.completed ? 'opacity-75' : ''} priority-${todo.priority} fade-in`}>
      <Row className="align-items-center">
        <Col xs="auto">
          <Button
            variant="link"
            onClick={() => toggleTodo(todo.id)}
            aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
            className="p-0"
          >
            {todo.completed ? (
              <FaCheckCircle className="text-success" size={20} />
            ) : (
              <FaCircle className="text-muted" size={20} />
            )}
          </Button>
        </Col>
        
        <Col>
          {isEditing ? (
            <InputGroup>
              <Form.Control
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onBlur={handleEdit}
                onKeyDown={handleKeyPress}
                autoFocus
                maxLength={200}
              />
              <Button variant="outline-success" onClick={handleEdit}>
                <FaCheckCircle />
              </Button>
              <Button variant="outline-secondary" onClick={() => setIsEditing(false)}>
                <FaCircle />
              </Button>
            </InputGroup>
          ) : (
            <div 
              className={`${todo.completed ? 'text-decoration-line-through text-muted' : ''} cursor-pointer`}
              onDoubleClick={() => setIsEditing(true)}
              style={{ cursor: 'pointer' }}
            >
              {todo.text}
            </div>
          )}
        </Col>

        <Col xs="auto">
          <div className="d-flex align-items-center gap-2">
            <span title={`Priority: ${todo.priority}`}>
              {getPriorityIcon(todo.priority)}
            </span>
            <small className="text-muted">
              {new Date(todo.createdAt).toLocaleDateString()}
            </small>
          </div>
        </Col>

        <Col xs="auto">
          <div className="d-flex gap-1">
            <Button
              variant="outline-primary"
              size="sm"
              onClick={() => setIsEditing(!isEditing)}
              title="Edit todo"
            >
              <FaEdit />
            </Button>
            <Button
              variant="outline-danger"
              size="sm"
              onClick={() => deleteTodo(todo.id)}
              title="Delete todo"
            >
              <FaTrash />
            </Button>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default TodoItem;
