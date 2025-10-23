import { Component, OnInit ,Renderer2, ViewChild} from '@angular/core';
import { HostListener } from "@angular/core";
import { NgxSpinnerService } from 'ngx-spinner';
import { ElementRef } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit{
  @ViewChild('sliderMenu') sliderMenu: ElementRef<any> | undefined;
  private mouseOverMenu = false;
  public height: string | undefined;
  public width: string | undefined;
  imageUrl = 'https://img.icons8.com/ios-glyphs/30/FFFFFF/moon-symbol.png';
  // imageUrl1 = 'https://img.icons8.com/ios-glyphs/30/FFFFFF/sun--v1.png';
  imageUrl4 = 'https://img.icons8.com/external-inkubators-detailed-outline-inkubators/25/FFFFFF/external-full-screen-arrows-inkubators-detailed-outline-inkubators.png';
  imageUrl5 = 'https://img.icons8.com/external-inkubators-detailed-outline-inkubators/25/FFFFFF/external-exit-full-screen-arrows-inkubators-detailed-outline-inkubators.png';
  home="https://img.icons8.com/external-inkubators-glyph-inkubators/25/FFFFFF/external-home-ecommerce-user-interface-inkubators-glyph-inkubators.png";

  public darkmode:any=false;
  public getScreenWidth: any;
  public getScreenHeight: any;

  windowSize: { width: number; height: number; } | undefined;
  currentImageIndex = 0;
  scrHeight:any;
  scrWidth:any;
  public screenWidth: any;
  public screenHeight: any;
  elem:any=document.documentElement;
  constructor(private spinner: NgxSpinnerService,
    private routes:Router) {
        this.spinner.show();
        setTimeout(() => {
          this.spinner.hide();
        }, 3000); // Change the duration as per your requirement
      // }

  };
  ngOnInit(): void {


    const vh = window.innerHeight;
    const vw = window.innerWidth;
    // Calculate the height and width based on the viewport size
    this.height = `${vh * 0.6}px`;
    this.width = `${vw * 0.8}px`;

    this.screenWidth = window.innerWidth;
    this.screenHeight = window.innerHeight;
  }

  buttonchange1(){
    if (this.elem.requestFullscreen) {
      this.elem.requestFullscreen();
      this.buttonchange2();
    }

  };
  buttonchange2(){
    if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  };
  @HostListener('window:resize', ['$event'])
  onResize(event:any) {
    this.screenWidth = window.innerWidth;
    this.screenHeight = window.innerHeight;
  };
  buttonchange(){
    if (this.imageUrl === 'https://img.icons8.com/ios-glyphs/30/FFFFFF/moon-symbol.png') {
      this.imageUrl = 'https://img.icons8.com/ios-glyphs/30/FFFFFF/sun--v1.png';
    } else {
      this.imageUrl = 'https://img.icons8.com/ios-glyphs/30/FFFFFF/moon-symbol.png';
    }
    this.darkmode=!this.darkmode
    document.documentElement.setAttribute('data-theme',this.darkmode? "dark":"light")
  };
  buttonchange3(){
    this.routes.navigateByUrl('/Home')
  }


}
