import { useContext } from "react";
import { ModalContext } from "../ModalProvider";
import "./CreatePlaygroundModal.scss";
import { PlaygroundContext } from "../PlaygroundProvider";
import { CreateFolderStyles } from "./CreateFolderModal";

export const UpdateFolderTitleModal = () => {

  const { closeModal , modalPayload} = useContext(ModalContext);
  const {editFolderTitle} = useContext(PlaygroundContext);

  const onSubmitModal = (e) => {
    e.preventDefault();
    const folderName = e.target.folderName.value;
    editFolderTitle(folderName,modalPayload);
    closeModal();
  };

  return (
    <div className="modal-container">
      <form className="modal-body" onSubmit={onSubmitModal}>
        <span onClick={closeModal} className="material-icons close">
          close
        </span>
        <h1>Update Folder title</h1>
        <div style={CreateFolderStyles.inputContainer}>
            <input required name="folderName" style={CreateFolderStyles.inputContainer} placeholder="Enter Folder Name"/>
            <button style={CreateFolderStyles.btn} type="submit" >Create Folder</button>

        </div>
      </form>
    </div>
  );
};
