import { Container, Row, Col, Form, ButtonGroup, Button, InputGroup } from 'react-bootstrap';
import { FaSearch, FaTimes, FaList, FaClock, FaCheckCircle } from 'react-icons/fa';
import { useTodo } from '../contexts/TodoContext';

const FilterBar = () => {
  const { filter, setFilter, searchTerm, setSearchTerm, stats } = useTodo();

  const filters = [
    { key: 'all', label: 'All', count: stats.total, icon: FaList },
    { key: 'active', label: 'Active', count: stats.active, icon: FaClock },
    { key: 'completed', label: 'Completed', count: stats.completed, icon: FaCheckCircle }
  ];

  return (
    <Container className="mb-4">
      <Row>
        <Col>
          <div className="bg-body rounded shadow-sm p-3">
            <Row className="g-3">
              <Col md={6}>
                <InputGroup>
                  <InputGroup.Text>
                    <FaSearch />
                  </InputGroup.Text>
                  <Form.Control
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search tasks..."
                  />
                  {searchTerm && (
                    <Button
                      variant="outline-secondary"
                      onClick={() => setSearchTerm('')}
                      title="Clear search"
                    >
                      <FaTimes />
                    </Button>
                  )}
                </InputGroup>
              </Col>
              <Col md={6}>
                <ButtonGroup className="w-100">
                  {filters.map(({ key, label, count, icon: Icon }) => (
                    <Button
                      key={key}
                      variant={filter === key ? 'primary' : 'outline-primary'}
                      onClick={() => setFilter(key)}
                      className="d-flex align-items-center gap-1"
                    >
                      <Icon />
                      {label}
                      <span className="badge bg-light text-dark ms-1">{count}</span>
                    </Button>
                  ))}
                </ButtonGroup>
              </Col>
            </Row>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default FilterBar;
