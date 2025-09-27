import { useState } from 'react';
import { Container, Row, Col, Form, Button, InputGroup } from 'react-bootstrap';
import { FaPlus, FaCircle } from 'react-icons/fa';
import { useTodo } from '../contexts/TodoContext';

const AddTodo = () => {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('medium');
  const { addTodo } = useTodo();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      addTodo(text.trim(), priority);
      setText('');
      setPriority('medium');
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'danger';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'secondary';
    }
  };

  return (
    <Container className="mb-4">
      <Row>
        <Col>
          <Form onSubmit={handleSubmit}>
            <InputGroup size="lg">
              <Form.Control
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="What needs to be done?"
                maxLength={200}
                className="border-end-0"
              />
              <Form.Select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="border-start-0 border-end-0"
                style={{ maxWidth: '150px' }}
              >
                <option value="low">
                  <FaCircle className="text-success me-1" />
                  Low
                </option>
                <option value="medium">
                  <FaCircle className="text-warning me-1" />
                  Medium
                </option>
                <option value="high">
                  <FaCircle className="text-danger me-1" />
                  High
                </option>
              </Form.Select>
              <Button 
                type="submit" 
                variant={getPriorityColor(priority)}
                disabled={!text.trim()}
                className="d-flex align-items-center gap-2"
              >
                <FaPlus />
                Add Task
              </Button>
            </InputGroup>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default AddTodo;
