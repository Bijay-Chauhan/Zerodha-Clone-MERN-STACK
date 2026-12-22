import React from "react";
import "../../styles/aboutTeam.css";

function Team() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 mb-5 border-top">
        <h1 className="text-center">People</h1>
      </div>
      <div className="row p-5 ">
        <div className="col-6">
          <img src="media/images/linkedin.jpeg" />
          <h4>Bijay Prasad Chauhan</h4>
          <h5>BTech, CSE</h5>
        </div>
        <div className="col-6">
          <p>
            I am an aspiring AI/ML Engineer with a strong interest in Artificial
            Intelligence, Machine Learning, and Full-Stack Development. I have
            knowledge of Python, NumPy, Pandas, SQL, Data Preprocessing,
            Exploratory Data Analysis, and Machine Learning algorithms.
          </p>
          <p>
            I enjoy solving real-world problems through technology and building
            practical projects. I have also worked with the MERN stack (MongoDB,
            Express.js, React.js, and Node.js) to develop web applications.
          </p>
          <p>
            I am continuously learning new technologies, improving my
            problem-solving skills, and looking for opportunities to gain
            practical experience and contribute to innovative projects.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
<h1>Team section</h1>;
