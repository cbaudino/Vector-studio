
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import Toolbar from './components/Toolbar';
import CanvasComponent from './components/CanvasComponent';
import InspectorPanel from './components/InspectorPanel';
import LayersPanel from './components/LayersPanel';
import { CanvasProvider } from './contexts/CanvasContext';
import './App.css';

function App() {
  return (
    <CanvasProvider>
      <Container fluid className="vh-100 d-flex flex-column">
        {/* We can add a main menu navbar here later */}
        <Row className="flex-grow-1">
          <Col xs={1} md={1} className="p-0">
            <Toolbar />
          </Col>
          <Col xs={10} md={8} className="p-0">
            <CanvasComponent />
          </Col>
          <Col xs={1} md={3} className="p-0">
            <InspectorPanel />
            <LayersPanel />
          </Col>
        </Row>
      </Container>
    </CanvasProvider>
  );
}

export default App;
