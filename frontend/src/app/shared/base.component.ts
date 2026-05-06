export abstract class BaseComponent{

  loading: boolean = false;
  error: string = '';

  startLoading(){
    this.loading = true;
  }

  stopLoading(){
    this.loading = false;
  }

  handleError(err: any){
    this.error = 'Error occurred'
    this.loading = false;
    console.error(err);
  }
}
