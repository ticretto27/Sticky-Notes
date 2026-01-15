import React from "react";

const Note = (props) => {
  //console.log(props) shows removeNote in the console
  const updateTitle = (e) => {
    const updatedValue = e.target.value;
    const editMeId = props.note.id;

    props.onType(editMeId, "title", updatedValue);
  };

  const updateDescription = (e) => {
    const updatedValue = e.target.value;
    const editMeId = props.note.id;
    props.onType(editMeId, "description", updatedValue);
  };

  const clickDelete = () => {
    props.removeNote(props.note.id);
    //calling our removeNote method to our new function
    //passing it our note id
  };

  return (
    <li className="note">
      <input
        className="note__title"
        type="text"
        placeholder="Title"
        value={props.note.title}
        onChange={updateTitle}
      />
      <textarea
        className="note__description"
        placeholder="Description..."
        value={props.note.description}
        onChange={updateDescription}
      />
      <span className="note__delete" onClick={clickDelete}>
        X
      </span>
    </li>
  );
  //onClick function is added to our span of X so we can insert our removeNote function
};

export default Note;
