import React, { useCallback, useContext } from 'react';
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import './css/projects.css';
import { LanguageContext } from '../context/LanguageContext';
import { translations } from '../translations';

import project2 from '../img/amazon-clone.jpg'
import project3 from '../img/blog-1.jpg'
import project4 from '../img/blog-2.jpg'
import project5 from '../img/blog-3.jpg'
import project11 from "../img/famms1.jpg"
import project12 from "../img/amazon1.0.jpg"
import project13 from "../img/linkedin-clone.jpg"
import project14 from "../img/proyectobiometria.jpg"
import project15 from "../img/huertosverticales.jpg"
import projectKastalia from "../img/Kastalia.jpg"
import projectTpellicer from "../img/tpellicer.png"
import projectAirport1 from "../img/airport-passenger-bot1.png"

function Projects() {
  const { language } = useContext(LanguageContext);
  const t = translations[language].projects;

  const particlesInit = useCallback(async engine => {
    await loadFull(engine);
  }, []);

  const projects = [
    {
      title: t.biometria.title,
      description: language === 'es' ? (
        <>
          Sistema integral de monitoreo ambiental para la recolección y visualización de datos de calidad del aire en tiempo real. Incluye nodos sensores Arduino, transmisión BLE a una app Android, y un panel web administrativo con mapas de calor.
          <br /><br />
          <strong>Usuarios de prueba:</strong><br />
          Ciudadano: Correo: ffmusicff20@gmail.com / Contraseña: Testeo77<br />
          Admin: Correo: Endika / Contraseña: ematuteblanco@gmail.com
        </>
      ) : (
        <>
          Comprehensive environmental monitoring system for real-time air quality data collection and visualization. Includes Arduino sensor nodes, BLE transmission to an Android app, and an administrative web dashboard with heat maps.
          <br /><br />
          <strong>Test Users:</strong><br />
          Citizen: Email: ffmusicff20@gmail.com / Password: Testeo77<br />
          Admin: Email: Endika / Password: ematuteblanco@gmail.com
        </>
      ),
      stack: ["React", "Firebase", "Android", "Arduino", "IoT", "Java", "C++", "JavaScript", "Bootstrap"],
      image: project14,
      liveDemo: "https://proyectodebiometria.web.app",
      github: "https://github.com/JosueBellota/ProyectoDeBiometria"
    },
    {
      title: t.kastalia.title,
      description: t.kastalia.description,
      stack: ["Unity 6", "C#", "URP", "VFX Graph", "AI Navigation", "Cinemachine"],
      image: projectKastalia,
      liveDemo: "https://josuebellotaichaso.itch.io/kastalia",
      github: "https://github.com/JosueBellota/Kastalia-Proyecto-Videojuegos-UPV"
    },
    {
      title: t.tpellicer.title,
      description: t.tpellicer.description,
      stack: ["Web", "HTML/CSS", "JavaScript"],
      image: projectTpellicer,
      liveDemo: "https://tpellicer.com/",
      github: "https://github.com/JosueBellota"
    },
    {
      title: t.airport.title,
      description: language === 'es' ? (
        <>
          Robot guía autónomo para entornos aeroportuarios desarrollado sobre ROS 2 Jazzy Jalisco y simulado en Gazebo. Combina navegación autónoma (Nav2 con waypoints y rutas), evasión de obstáculos mediante LiDAR, visión artificial para detección y seguimiento de personas, reconocimiento de gestos para llamar al robot y una interfaz web de control conectada vía Rosbridge y un servidor de visión en Flask.
        </>
      ) : (
        <>
          Autonomous guide robot for airport environments developed on ROS 2 Jazzy Jalisco and simulated in Gazebo. Combines autonomous navigation (Nav2 with waypoints and routes), obstacle avoidance via LiDAR, computer vision for person detection and tracking, gesture recognition to call the robot, and a web control interface connected via Rosbridge and a vision server in Flask.
        </>
      ),
      stack: ["ROS 2 Jazzy", "Gazebo Sim", "Python", "C++", "OpenCV", "Flask", "Node.js", "HTML/CSS/JavaScript", "Linux (Ubuntu 24.04)"],
      image: projectAirport1,
      liveDemo: "https://youtube.com/playlist?list=PLIC44txUfk1I&si=VrXlV4byupKZ5t0A",
      github: "https://github.com/JosueBellota/airport-passenger-bot"
    },
    {
      title: t.amazon.title,
      description: t.amazon.description,
      stack: ["React", "CSS"],
      image: project12,
      liveDemo: "https://ecommerce-f4b53.web.app/",
      github: "https://github.com/JosueBellota/Amazon-clone"
    },
    {
      title: t.huertos.title,
      description: language === 'es' ? (
        <>
          Plataforma web integral para la gestión y monitoreo inteligente de huertos verticales. Permite administrar cultivos, visualizar datos de sensores (humedad, pH, luz) en tiempo real y optimizar el cuidado mediante decisiones basadas en datos.
          <br /><br />
          <strong>Usuario de prueba:</strong><br />
          Correo: Test / Contraseña: Test7
        </>
      ) : (
        <>
          Comprehensive web platform for intelligent management and monitoring of vertical gardens. Allows crop management, real-time visualization of sensor data (humidity, pH, light), and care optimization through data-driven decisions.
          <br /><br />
          <strong>Test User:</strong><br />
          Email: Test / Password: Test7
        </>
      ),
      stack: ["PHP", "MySQL", "JavaScript", "HTML/CSS", "Chart.js"],
      image: project15,
      liveDemo: "https://jbelich.upv.edu.es/",
      github: "https://github.com/JosueBellota/GTI_Huertos_Verticales"
    },
    {
      title: t.ecommerce.title,
      description: t.ecommerce.description,
      stack: ["React", "Tailwind CSS"],
      image: project11,
      liveDemo: "https://famms-fashion.web.app/",
      github: "https://github.com"
    },
    {
      title: t.linkedin.title,
      description: t.linkedin.description,
      stack: ["React", "CSS"],
      image: project13,
      liveDemo: "https://linkedin-4a9f2.web.app/",
      github: "https://github.com"
    },

    {
      title: "Blog",
      description: "",
      stack: [],
      image: project5,
      liveDemo: "https://blog-3-8fa22.web.app/",
      github: "https://github.com"
    },
    {
      title: "Blog",
      description: "",
      stack: [],
      image: project4,
      liveDemo: "https://blog-2-aa8dd.web.app/",
      github: "https://github.com"
    },
    {
      title: "Website",
      description: "",
      stack: [],
      image: project3,
      liveDemo: "https://blog-1-40308.web.app/",
      github: "https://github.com"
    }
  ];

  return (
    <section className="our-projects">
      <Particles
        id="tsparticles-projects"
        init={particlesInit}
        options={{
          fullScreen: { enable: false },
          background: {
            color: {
              value: "transparent",
            },
          },
          fpsLimit: 120,
          interactivity: {
            events: {
              onClick: {
                enable: false,
                mode: "push",
              },
              onHover: {
                enable: true,
                mode: "grab",
              },
              resize: true,
            },
            modes: {
              push: {
                quantity: 4,
              },
              repulse: {
                distance: 200,
                duration: 0.4,
              },
              grab: {
                distance: 140,
                links: {
                  opacity: 1,
                },
              },
            },
          },
          particles: {
            color: {
              value: "#ffffff",
            },
            links: {
              color: "#ffffff",
              distance: 150,
              enable: true,
              opacity: 0.5,
              width: 1,
            },
            collisions: {
              enable: true,
            },
            move: {
              directions: "none",
              enable: true,
              outModes: {
                default: "bounce",
              },
              random: false,
              speed: 2,
              straight: false,
            },
            number: {
              density: {
                enable: true,
                area: 800,
              },
              value: 40,
            },
            opacity: {
              value: 0.5,
            },
            shape: {
              type: "circle",
            },
            size: {
              value: { min: 1, max: 3 },
            },
          },
          detectRetina: true,
        }}
        className="particles-bg"
      />
      <div className="container-project">
        <div className="project-title">
          <h2 id="projects">{t.title}</h2>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <div className="project-card__image">
                <img src={project.image} alt={project.title} />
              </div>
              <div className="project-card__content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-card__stack">
                  {project.stack.map((tech, i) => (
                    <span key={i}>{tech}</span>
                  ))}
                </div>
                <div className="project-card__links">
                  {project.liveDemo && (
                    <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="btn">{t.liveDemo}</a>
                  )}
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn">{t.github}</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects 