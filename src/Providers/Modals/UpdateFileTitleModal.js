import { useContext } from "react";
import { ModalContext } from "../ModalProvider";
import { CreateFolderStyles } from "./CreateFolderModal";
import "./CreatePlaygroundModal.scss";
import { PlaygroundContext } from "../PlaygroundProvider";

export const UpdateFileTitleModal = () => {
  const { closeModal, modalPayload } = useContext(ModalContext);
  const {editFileTitle}=useContext(PlaygroundContext);

  const onSubmitModal=(e)=>{
    e.preventDefault();
    const fileName = e.target.fileName.value;
    editFileTitle(fileName, modalPayload.folderId, modalPayload.fileId);
    closeModal();

  }


  return (
    <div className="modal-container">
      <form onSubmit={onSubmitModal} className="modal-body">
        <span onClick={closeModal} className="material-icons close">close</span>
        <h1>Update Card title</h1>
        <div style={CreateFolderStyles.inputContainer}>
          <input
            required
            name="fileName"
            style={CreateFolderStyles.input}
            placeholder="Enter Folder Name"
          />
          <button style={CreateFolderStyles.btn} type="submit">
            Create Folder
          </button>
        </div>
      </form>
    </div>
  );
};
