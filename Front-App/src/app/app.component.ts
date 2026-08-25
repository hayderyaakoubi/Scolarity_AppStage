import { Component, ElementRef, ViewChild } from '@angular/core';

declare var require: any;

import * as pdfMake from "pdfmake/build/pdfmake";
import * as pdfFonts from "pdfmake/build/vfs_fonts";
const htmlToPdfmake = require("html-to-pdfmake");
import { jsPDF } from 'jspdf';
import domtoimage from 'dom-to-image';
(pdfMake as any).vfs = pdfFonts.pdfMake.vfs;
// Autre Methode 

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
}
  
