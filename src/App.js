import React, { Component } from "react";
import Header from "./Header.js";
import NotesList from "./NotesList.js";

const newNote = {
  id: Date.now(),
  title: "",
  description: "",
  doesMatchSearch: true,
};

class App extends Component {
  state = {
    notes: [
      {
        id: Date.now(),
        title: "",
        description: "",
        doesMatchSearch: true,
      },
    ],
    searchText: "",
  };

  onSearch = (text) => {
    const newSearchText = text.toLowerCase();

    const updatedNotes = this.state.notes.map((note) => {
      if (!newSearchText) {
        note.doesMatchSearch = true;

        return note;
      } else {
        const title = note.title.toLowerCase();

        const description = note.description.toLowerCase();

        const titleMatch = title.includes(newSearchText);

        const descriptionMatch = description.includes(newSearchText);

        const hasMatch = titleMatch || descriptionMatch;

        note.doesMatchSearch = hasMatch;
        return note;
      }
    });
    this.setState({
      notes: updatedNotes,
      searchText: newSearchText,
    });
  };

  removeNote = (noteId) => {
    //removeNote requires the Id of the note we want to remove as the function

    const updatedNotes = this.state.notes.filter((note) => note.id !== noteId);
    //to return the notes that don't match the ID of the note we want to delete
    //filters through the notes from state. for each note, only return the new note as long as the note id doesn't match the id of the note that was passed to us in the method
    this.setState({ notes: updatedNotes });
  };

  //Next, we have to use lifecycle functions to save notes to local storage
  componentDidUpdate() {
    const stringifiedNotes = JSON.stringify(this.state.notes);
    //stringifies notes b/c that's how local storage needs to be savedNotes
    //we are stringifying our notes (this.state.notes)
    localStorage.setItem("savedNotes", stringifiedNotes);
    //saving to local storage
    //using savedNotes and passing it the stringifiedNotes
  }

  //when our component first mounts, it checks to see if anything is in the local storage saved notes property
  //if so, we load it up. if not, we don't do anything
  componentDidMount() {
    const stringifiedNotes = localStorage.getItem("savedNotes");
    //checks what is in local storage
    if (stringifiedNotes) {
      //if something is in stringified notes, we want to parse it back into an object
      const savedNotes = JSON.parse(stringifiedNotes);
      this.setState({ notes: savedNotes });
      //then, we set our state of notes and notes is equal to saved notes
    }
  }

  onType = (editMeId, updatedKey, updatedValue) => {
    const updatedNotes = this.state.notes.map((note) => {
      if (note.id !== editMeId) {
        return note;
      } else {
        if (updatedKey === "title") {
          note.title = updatedValue;
          return note;
        } else {
          note.description = updatedValue;
          return note;
        }
      }
    });
    this.setState({ notes: updatedNotes });
  };

  addNote = () => {
    const newNote = {
      id: Date.now(),
      title: "",
      description: "",
      doesMatchSearch: true,
    };
    const newNotes = [newNote, ...this.state.notes];
    this.setState({ notes: newNotes });
  };

  render() {
    return (
      <div>
        <Header
          onSearch={this.onSearch}
          addNote={this.addNote}
          searchText={this.state.searchText}
        />
        <NotesList
          removeNote={this.removeNote}
          //removeNote function passed to notesList because we are passing it to Note
          onType={this.onType}
          notes={this.state.notes}
        />
      </div>
    );
  }
}

export default App;
