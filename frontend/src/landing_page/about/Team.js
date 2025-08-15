import React from "react";
function Team() {
  return (
    <div className="container">
      <div className="row p-3 mt-5 border-top">
        <h1 className="text-center ">About Me</h1>
      </div>
      <div
        className="row p-3 text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-6 p-3 text-center">
          <img
            src="media/images/MY.jpg"
            style={{ borderRadius: "100%", width: "50%" }}
            alt="MY"
          />
          <h4 className="mt-5">Ajay Pratap Chand</h4>
          <h6>Software Engineer</h6>
        </div>
        <div className="col-6 p-3">
          <p>
            I am a Computer Science undergraduate skilled in data structures,
            algorithms, and object-oriented programming. My academic background
            includes strong knowledge of Operating Systems, DBMS, and Computer
            Networks.
          </p>
          <p>
            Driven by curiosity and a commitment to self-learning, I thrive in
            team-oriented environments and am eager to contribute to building
            scalable, high-quality software.
          </p>
          <p>
            Connect on{" "}
            <a
              href="https://www.linkedin.com/in/apc4168/"
              style={{ textDecoration: "none" }}
            >
              LinkedIn
            </a>{" "}
            /{" "}
            <a href="" style={{ textDecoration: "none" }}>
              GitHub
            </a>{" "}
            /{" "}
          </p>
        </div>
      </div>
    </div>
  );
}
export default Team;
