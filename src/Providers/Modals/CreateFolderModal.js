import { useContext } from "react";
import "./CreateFolderModal.scss";
import "./CreatePlaygroundModal.scss";
import { ModalContext } from "../ModalProvider";
import { PlaygroundContext } from "../PlaygroundProvider";


export const CreateFolderModal = () => {

    const modalFeatures = useContext(ModalContext);
    const { createNewFolder}=useContext(PlaygroundContext);
    const closeModal = ()=>{
        modalFeatures.closeModal();

    };

    const onSubmitModal = (e) => {
    e.preventDefault();
    const folderName = e.target.folderName.value;
    createNewFolder(folderName);
    console.log(folderName);
    closeModal();
    };
    
  return (
    <div className="modal-container" >
      <form className="modal-body" onSubmit={onSubmitModal}>
        <span onClick={closeModal} className="material-icons close">close</span>
        <h1>Create New Folder</h1>
        <div style={CreateFolderStyles.inputContainer}>
          <input name="folderName" style={CreateFolderStyles.input} placeholder="Enter Folder Name" />
          <button style={CreateFolderStyles.btn} type="submit">
            Create Folder
          </button>
        </div>
      </form>
    </div>
  );
};

export const CreateFolderStyles = {
  inputContainer: {
    display: 'flex',
    gap: 10,
  },
  input: {
    flexGrow: 1,
    padding: 10,
  },
  btn: {
    backgroundColor: '#241F21',
    border: 'none',
    borderRadius: 4,
    padding: '0px 10px',
    color: 'white',
  },
};

