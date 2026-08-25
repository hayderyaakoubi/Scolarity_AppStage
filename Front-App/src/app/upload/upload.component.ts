import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-upload',
  templateUrl: './upload.component.html',
  styleUrls: ['./upload.component.css']
})
export class UploadComponent implements OnInit {
file: any | undefined
result:any={}
img:any=''
  constructor(private http:HttpClient) { }

  ngOnInit(): void {
  }

   getFile(e:any){
    let file=e.target.files[0]
    this.file=file
    console.log(file)
   }
 upload(test:any){
 const formData = new FormData();
 formData.append('file', this.file);
 formData.append('fullName', test.fullName);
 formData.append('dateOfBirth', test.dateOfBirth);
 console.log(formData)
 this.http.post('http://localhost:8090/upload', formData)
   .subscribe(
     (data) => {
       console.log('File uploaded successfully');
       console.log(data)
       this.result=data
       console.log('Image Name ::: '+this.result.fileName)
       //this.img='http://localhost:8090/uploads/files/1685395544644-file.jpg'
      this.img='http://localhost:8090/uploads/files/'+this.result.fileName
     },
     (error) => {
       console.error('Error uploading file:', error);
     }
   );
 }
}
