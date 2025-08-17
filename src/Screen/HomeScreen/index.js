import { useContext, useEffect } from "react";
import { Modal } from "../../Providers/Modals/Modal";
import "./index.scss";
import { RightComponent } from "./RightComponent";
import { modalConstants, ModalContext } from "../../Providers/ModalProvider";

export const HomeScreen = () => {
  const modalFeatures = useContext(ModalContext);

  const openCreatePLaygroundModal = () => {
    modalFeatures.openModal(modalConstants.CREATE_PLAYGROUND);
  };

  useEffect(() => {
    // Load FinisherHeader after the component mounts
    const script = document.createElement("script");
    script.src = "/finisher-header.es5.min.js";
    script.onload = () => {
      if (window.FinisherHeader) {
        new window.FinisherHeader({
          count: 100,
          size: { min: 2, max: 8, pulse: 0 },
          speed: { x: { min: 0, max: 0.4 }, y: { min: 0, max: 0.6 } },
          colors: {
            background: "#1E1E1E",
            particles: ["#fbfcca", "#d7f3fe", "#ffd0a7"]
          },
          blending: "overlay",
          opacity: { center: 0.65, edge: 0 },
          skew: -2,
          shapes: ["c"],
          className: "finisher-header"
        });
      }
    };
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
      // Optionally, remove the canvas if needed
      const canvas = document.getElementById("finisher-canvas");
      if (canvas) canvas.remove();
    };
  }, []);

  return (
    <div className="home-container">
      <div className="left-container">
        <div className="finisher-header"></div>
        <div className="items-container">
          <img src="logo.png" alt="Company logo" />
          <h1>Your Compile machine</h1>
          <h2>Code.compile.debug.result</h2>
          <button onClick={openCreatePLaygroundModal}>
            <span className="material-icons">add</span>
            Create Codeground
          </button>
        </div>
      </div>
      <RightComponent />
      <Modal />
    </div>
  );
};