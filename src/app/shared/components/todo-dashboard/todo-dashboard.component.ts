import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../models/todo';
import { todosData4 } from '../../consts/todo';
import { SnackBarService } from '../../services/snackbar.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {
  todosArr: Itodo[] = [];
  editTodo !: Itodo;

  constructor(
    private _snackbar: SnackBarService,
    private _matDialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.todosArr = todosData4;
  }

  getNewTodo(newTodo: Itodo) {
    this.todosArr.unshift(newTodo);
    this._snackbar.openSnackbar(`The new TodoItem ${newTodo.todoItem} is added successfully!!!`);
  }

  getRemoveID(removeID: string) {
    let config = new MatDialogConfig();
    config.data = `Are you sure to delte thi todoItem with id ${removeID}`;
    config.width = '400px';
    config.disableClose = true;
    let matDialogRef = this._matDialog.open(GetConfirmComponent, config);
    matDialogRef.afterClosed()
      .subscribe({
        next: resp => {
          if (resp) {
            let getIndex = this.todosArr.findIndex(t => t.todoID === removeID);
            this.todosArr.splice(getIndex, 1);
            this._snackbar.openSnackbar(`The todoItem with id ${removeID} is removed successfully!!!`);
          }
        },
        error: err => {
          this._snackbar.openSnackbar(err.msg);
        }
      })
  }

  getEditTodo(editTodo: Itodo) {
    this.editTodo = editTodo;
  }

  getUpdatedTodo(updatedTodo: Itodo) {
    let getIndex = this.todosArr.findIndex(t => t.todoID === updatedTodo.todoID)
    this.todosArr[getIndex] = updatedTodo;
    this._snackbar.openSnackbar(`The todo Item ${updatedTodo.todoItem} is updated successfully!!!`)
  }
}
