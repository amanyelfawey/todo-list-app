import { Container, Row, Col, Badge, Button } from 'react-bootstrap';
import { FaList, FaSun, FaMoon, FaCheckCircle, FaClock, FaTasks } from 'react-icons/fa';
import { useTheme } from '../contexts/ThemeContext';
import { useTodo } from '../contexts/TodoContext';

const Header = () => {
  const { theme, toggleTheme, isDark } = useTheme();
  const { stats } = useTodo();

  return (
    <header className="bg-body shadow-sm border-bottom sticky-top">
      <Container fluid>
        <Row className="align-items-center py-3">
          <Col md={8}>
            <div className="d-flex align-items-center mb-2">
              <FaList className="text-primary me-2" size={24} />
              <h1 className="h3 mb-0 text-body">Todo List</h1>
            </div>
            <div className="d-flex gap-3 flex-wrap">
              <Badge bg="secondary" className="d-flex align-items-center gap-1">
                <FaTasks className="me-1" />
                <strong>{stats.total}</strong> total
              </Badge>
              <Badge bg="warning" className="d-flex align-items-center gap-1">
                <FaClock className="me-1" />
                <strong>{stats.active}</strong> active
              </Badge>
              <Badge bg="success" className="d-flex align-items-center gap-1">
                <FaCheckCircle className="me-1" />
                <strong>{stats.completed}</strong> completed
              </Badge>
            </div>
          </Col>
          <Col md={4} className="text-end">
            <Button 
              variant="outline-secondary"
              onClick={toggleTheme}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              className="rounded-circle"
              size="lg"
            >
              {isDark ? <FaSun /> : <FaMoon />}
            </Button>
          </Col>
        </Row>
      </Container>
    </header>
  );
};

export default Header;
