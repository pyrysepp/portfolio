import React from "react"
import { Container, Modal, Row, Col, Button } from "react-bootstrap"
import { styled } from "styled-components"
import githubIcon from "../assets/github.svg"
import linkIcon from "../assets/link.svg"

const CardImage = styled.img`
  width: 100%;
  height: 20rem;
  object-fit: contain;
  margin-bottom: 40px;
  @media (max-width: 575.98px) {
    height: 10rem;
  }
`

const SingleModal = ({ show, handleClose, project }) => {
  return (
    <Modal
      centered
      show={show}
      onHide={handleClose}
      dialogClassName="modal-custom"
    >
      <Modal.Header closeButton>
        <Modal.Title>{project.title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Container>
          <CardImage src={project.image} alt={project.title} />

          <Row>
            <Col>
              <h6>
                <b>About project</b>
              </h6>
            </Col>
          </Row>
          <Row>
            <Col>
              <p>{project.about}</p>
            </Col>
          </Row>

          <Row>
            <Col>
              <h6>
                <b>What I learned?</b>
              </h6>
            </Col>
          </Row>
          <Row>
            <Col>
              <p>{project.learned}</p>
            </Col>
          </Row>
        </Container>
      </Modal.Body>
      <Modal.Footer className="justify-content-center">
        {project.link && (
          <a className="project-icon" href={project.link}>
            <img src={linkIcon} width="30" height="30" alt="Project link" />
          </a>
        )}
        {project.github && (
          <a className="project-icon" href={project.github}>
            <img src={githubIcon} width="30" height="30" alt="GitHub repository" />
          </a>
        )}
        <Button className="closebutton" onClick={handleClose}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  )
}

export default SingleModal
