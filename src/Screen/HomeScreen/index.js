import { useContext } from "react";
import { Modal } from "../../Providers/Modals/Modal";
import "./index.scss";
import { RightComponent } from "./RightComponent";
import { modalConstants, ModalContext } from "../../Providers/ModalProvider";

export const HomeScreen = () => {
  const modalFeatures = useContext(ModalContext);

  const openCreatePLaygroundModal = () => {
    modalFeatures.openModal(modalConstants.CREATE_PLAYGROUND);
  };

  return (
    <div className="home-container">
      <div className="left-container">
        <div className="items-container">
          <img src="logo.png" alt="Company logo" /> {/* ✅ fixed alt */}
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
