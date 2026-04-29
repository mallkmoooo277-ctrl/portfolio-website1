import { Container, Row, Col, Tab, Nav } from "react-bootstrap"; 
import { ProjectCard } from "./ProjectCard"; 
import projImg1 from "../assets/img/project-img1.png"; 
import projImg2 from "../assets/img/project-img2.png"; 
import projImg3 from "../assets/img/project-img3.png"; 
import projImg4 from "../assets/img/project-img4.png"; 
import colorSharp2 from "../assets/img/color-sharp2.png"; 
import TrackVisibility from 'react-on-screen'; 
 
export const Projects = () => {
 
  const projects = [ 
    { 
      title: "Business Startup", 
      description: "Design & Development", 
      imgUrl: projImg1, 
    }, 
    { 
      title: "Business Startup", 
      description: "Design & Development", 
      imgUrl: projImg3, 
    }, 
    { 
      title: "bootstrap", 
      description: "what is bootstrap", 
      imgUrl: projImg4, 
    }, 
    { 
      title: "Business Startup", 
      description: "Design & Development", 
      imgUrl: projImg2, 
    }, 
  ]; 

 
  return ( 
    <section className="project" id="projects"> 
      <Container> 
        <Row> 
          <Col size={12}> 
            <TrackVisibility> 
              {({ isVisible }) => 
              <div className={isVisible ? "animate__animated animate__fadeIn": ""}> 
                <h2>Projects</h2> 
                <p>Lorem Ipsum is simply dummy text of the printing and typesetting 
industry. Lorem Ipsum has been the industry's standard dummy text.</p> 
                <Tab.Container id="projects-tabs" defaultActiveKey="first"> 
                  <Nav variant="pills" className="nav-pills mb-5 justify-content
center align-items-center" id="pills-tab"> 
                    <Nav.Item> 
                      <Nav.Link eventKey="first">Tab 1</Nav.Link> 
                    </Nav.Item> 
                     <Nav.Item> 
                      <Nav.Link eventKey="second">Tab 2</Nav.Link> 
                    </Nav.Item> 
                    <Nav.Item> 
                      <Nav.Link eventKey="third">Tab 3</Nav.Link> 
                    </Nav.Item> 
                  </Nav> 
                  <Tab.Content id="slideInUp" className={isVisible ? 
"animate__animated animate__slideInUp" : ""}> 
                    <Tab.Pane eventKey="first"> 
                      <Row> 
                        { 
                          projects.map((project, index) => { 
                            return ( 
                              <ProjectCard 
                                key={index} 
                                {...project} 
                                /> 
                            ) 
                          }) 
                        } 
                      </Row> 
                    </Tab.Pane> 
                    <Tab.Pane eventKey="second"> 
                      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
Cumque quam, quod neque provident velit, rem explicabo excepturi id illo molestiae 
blanditiis.</p> 
                    </Tab.Pane> 
                    <Tab.Pane eventKey="third"> 
                      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.Cumque quam, quod neque provident velit, rem explicabo excepturi id illo molestiae 
blanditiis.</p> 
                    </Tab.Pane> 
                  </Tab.Content> 
                </Tab.Container> 
              </div>} 
            </TrackVisibility> 
          </Col> 
        </Row> 
      </Container> 
      <img className="background-image-right" src={colorSharp2}></img> 
    </section> 
  )
  const projects1 = [
  { title: "Project 1", description: "Design", imgUrl: projImg1 },
  { title: "Project 2", description: "Dev", imgUrl: projImg2 },
];

const projects2 = [
  { title: "UI Project", description: "Figma", imgUrl: projImg3 },
  { title: "Mobile App", description: "React Native", imgUrl: projImg4 },
];

const projects3 = [
  { title: "E-commerce", description: "Full Stack", imgUrl: projImg2 },
  { title: "Dashboard", description: "Admin Panel", imgUrl: projImg1 },
]; 
}