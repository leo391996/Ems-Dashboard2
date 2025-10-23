import { Component } from '@angular/core';
import * as AWS from 'aws-sdk';
import * as Highcharts from 'highcharts';
import HC_more from "highcharts/highcharts-more";
HC_more(Highcharts);
import { HttpClient} from '@angular/common/http';
// import { DatePipe } from '@angular/common';
@Component({
  selector: 'app-data',
  templateUrl: './data.component.html',
  styleUrls: ['./data.component.css']
})
export class DataComponent {

  Highcharts: typeof Highcharts = Highcharts;
  chardata: any[] = [];
  chartOptions: any;
  public modbus:any=[];
  public modbusdate: any=[];
  public modbusdate1: any=[];
  public timeStrArray = [];
  public modbuspower: any=[];
  public modbusvoltage: any=[];
  public modbuscurrent: any=[];
  public modbuspowerfactor: any=[];
  public modbusfrequency: any=[];
  public modbuspeed: any[]=[];
  public modbusnoise: any=[];
  public modbusvibration: any=[];
  public modbushumidity: any=[];
  public modbustemperature: any=[];
  public height: string | undefined;
  public width: string | undefined;
  public currentDate: Date | undefined;
  // adventislogo:any="src/app/images/Adventis_Blue_logo.png"
  adventislogo:any="/assets/images/Adventis_Blue_logo.png"
  updateFlag = false;
  constructor(public http: HttpClient) { }
 ngOnInit(){
  setInterval(() => {
    this.exportexcel3();
    this.currentDate = new Date();

  }, 5000);
// }, 1000);


  
      
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      this.height = `${vh * 0.6}px`;
      this.width = `${vw * 0.8}px`;
  };

  

public voltagechart:any={
  chart: {
    type: 'gauge',
    plotBackgroundColor: null,
    plotBackgroundImage: null,
    plotBorderWidth: 0,
    plotShadow: false,
    height: 210,
    width:385,
    backgroundColor: 'var(--chart-backgroundColor)',
},
credits: {
  enabled: false
  },

  title: {
    text: 'Voltage Chart',
    align: 'left',
    style: {
      color: 'var(--chart-weather)',
   }
},

pane: {
    startAngle: -90,
    endAngle: 89.9,
    background: null,
    center: ['50%', '75%'],
    size: '110%'
},

yAxis: {
    min: 0,
    max: 3500,
    tickPixelInterval: 72,
    tickPosition: 'inside',
    tickLength: 20,
    tickWidth: 2,
    minorTickInterval: null,
    labels: {
        distance: 20,
        style: {
            fontSize: '14px',
            color:'var(--chart-weathers)'
        }
    },
    plotBands: [{
        from: 0,
        to: 1166,
        color: '#55BF3B', // green
        thickness: 20
    }, {
        from: 1166,
        to: 2333,
        color: '#DDDF0D', // yellow
        thickness: 20
    }, {
        from: 2333,
        to: 3500,
        color: '#DF5353', // red
        thickness: 20
    }]
},

series: [{
    name: 'voltage',
    data:this.modbusvoltage,
    tooltip: {
        valueSuffix: ' V'
    },
    dataLabels: {
      format: '{y} V',
      borderWidth: 0,
      color: (
          Highcharts.defaultOptions.title &&
          Highcharts.defaultOptions.title.style &&
          Highcharts.defaultOptions.title.style.color
      ) || '#333333',
      style: {
          fontSize: '16px'
      }
  },
    dial: {
        radius: '80%',
        backgroundColor: 'gray',
        baseWidth: 12,
        baseLength: '0%',
        rearLength: '0%'
    },
    pivot: {
        backgroundColor: 'gray',
        radius: 6
    }
}]
};
public Speeedometer1:any={
    chart: {
      type: 'gauge',
      plotBackgroundColor: null,
      plotBackgroundImage: null,
      plotBorderWidth: 0,
      plotShadow: false,
      height: 210,
      width:385,
      backgroundColor: 'var(--chart-backgroundColor)',
  },
  credits: {
    enabled: false
    },
  

    title: {
      text: 'Current Chart',
      align: 'left',
      style: {
        color: 'var(--chart-weather)',
     }
  },
  pane: {
      startAngle: -90,
      endAngle: 89.9,
      background: null,
      center: ['50%', '75%'],
      size: '110%'
  },
  
  // the value axis
  yAxis: {
      min: 0,
      max: 350,
      tickPixelInterval: 72,
      tickPosition: 'inside',
      tickLength: 20,
      tickWidth: 2,
      minorTickInterval: null,
      labels: {
          distance: 20,
          style: {
              fontSize: '14px',
              color:'var(--chart-weathers)'
          }
      },
      plotBands: [{
          from: 0,
          to: 116,
          color: '#55BF3B', // green
          thickness: 20
      }, {
          from: 116,
          to: 233,
          color: '#DDDF0D', // yellow
          thickness: 20
      }, {
          from: 233,
          to: 350,
          color: '#DF5353', // red
          thickness: 20
      }]
  },
  
  series: [{
      name: 'Current',
      data: this.modbuscurrent,
      tooltip: {
          valueSuffix: ' Amp'
      },
      dataLabels: {
          format: '{y} Amp',
          borderWidth: 0,
          color: (
              Highcharts.defaultOptions.title &&
              Highcharts.defaultOptions.title.style &&
              Highcharts.defaultOptions.title.style.color
          ) || '#333333',
          style: {
              fontSize: '16px'
          }
      },
      dial: {
          radius: '80%',
          backgroundColor: 'gray',
          baseWidth: 12,
          baseLength: '0%',
          rearLength: '0%'
      },
      pivot: {
          backgroundColor: 'gray',
          radius: 6
      }
  
  }]   
};
// public temperature:any= {
//   chart: {
//     type: 'line',
//     height: 230,
//     width:385,
//     backgroundColor: 'var(--chart-backgroundColor)',
//     legend: {
//       enabled: false
//   },
//   // color: function () {
//   //   let value :any= ;
//   //   if (data >= 25 && value < 50) {
//   //     return 'orange';
//   //   } else if (value >= 50 && value < 60) {
//   //     return 'green';
//   //   } else if (value >= 60 && value <= 70) {
//   //     return 'red';
//   //   } else {
//   //     return '#F766AE'; // Default color
//   //   }
//   // }
// },
// title: {
//   text: 'Temperature Chart',
//   align: 'left',
//   style: {
//     color: 'var(--chart-weather)',
//  }
// },
// yAxis: {

//   min: 25,
//   max: 80,
//   tickInterval: 5,
// title: {
//     text: 'Temperature in °C',
//     align: 'high',
//     style: {
//       color:'var(--chart-weathers)'
//     }
// },
// labels: {
//     overflow: 'justify',
//     style: {
//       color:'var(--chart-weathers)'
//     }
// },
// },
// xAxis: {
// categories: this.modbusdate,
// min: 0,
// title: {
//     text: 'Time',
//     align: 'high',
//     style: {
//       color:'var(--chart-weathers)'
//     }
// },
// labels: {
//     style: {
//       color:'var(--chart-weathers)'
//     }
// },
// },
// plotOptions: {
// line: {
//   thickness:'10',
//   color: '#F766AE' 
// }
// }, 
// credits: {
// enabled: false
// },
//   series: [{
//     name: 'Series 1',
//     data:this.modbustemperature,
//     tooltip: {
//       valueSuffix: '°C'
//   },
//     showInLegend: false,
//   }]
// };
public temperature: any = {
  chart: {
    type: 'line',
    height: 230,
    width: 385,
    backgroundColor: 'var(--chart-backgroundColor)',
    legend: {
      enabled: false
    },
  },
  title: {
    text: 'Temperature Chart',
    align: 'left',
    style: {
      color: 'var(--chart-weather)',
    },
  },
  yAxis: {
    min: 25,
    max: 120,
    tickInterval: 5,
    title: {
      text: 'Temperature in °C',
      align: 'high',
      style: {
        color: 'var(--chart-weathers)',
      },
    },
    labels: {
      overflow: 'justify',
      style: {
        color: 'var(--chart-weathers)',
      },
    },
  },
  xAxis: {
    categories: this.modbusdate,
    min: 0,
    title: {
      text: 'Time',
      align: 'high',
      style: {
        color: 'var(--chart-weathers)',
      },
    },
    labels: {
      style: {
        color: 'var(--chart-weathers)',
      },
    },
  },
  plotOptions: {
    series: {
      color: '#F23482'
    //   zones: [{
    //     value: 25,
    //     color: 'orange'
    //   }, {
    //     value: 50,
    //     color: 'green'
    //   }, {
    //     value: 60,
    //     color: 'red'
    //   },
    // ],

    //   zones: [{
    //     value: 25,
    //     color: 'orange'
    //   }, {
    //     value: 50,
    //     color: 'orange'
    //   }, {
    //     value: 51,
    //     // color: 'green'
    //     color: '#4CC45A'
    //   }, {
    //     value: 60,
    //     // color: 'green'
    //     color:  '#4CC45A'
    //   }, {
    //     value: 61,
    //     color: 'red'
    //   }, {
    //     value: 70,
    //     color: 'red'
    //   }
    // ],
    },
  },
  credits: {
    enabled: false
  },
  series: [{
    name: 'Series 1',
    data: this.modbustemperature,
    tooltip: {
      valueSuffix: '°C',
    },
    showInLegend: false,
  }]
};

public gaugeOptions1:any= {
     chart: {
        type: 'gauge',
        plotBackgroundImage: null,
        height: 230,
        width:385,
        backgroundColor: 'var(--chart-backgroundColor)',
    },
    credits: {
      enabled: false
      },
    
    title: {
      text: 'Speed Chart in RPM',
      align: 'left',
      style: {
        color: 'var(--chart-weather)',
     }
  },
    pane: [{
        startAngle: -45,
        endAngle: 45,
        background: null,
        center: ['50%', '145%'],
        size: 450
    },

  ],

    exporting: {
        enabled: false
    },

    tooltip: {
        enabled: false
    },

    yAxis: [{
        min: 100,
        max: 1000,
        minorTickPosition: 'outside',
        tickPosition: 'outside',
        labels: {
            rotation: 'auto',
            distance: 20,
            style: {
              color: 'var(--chart-weather)',
           }
        },
        plotBands: [{
            from: 750,
            to: 1000,
            color: '#C02316',
            innerRadius: '100%',
            outerRadius: '105%'
        }],
        pane: 0,
    }, 
  ],
    series: [{
        name: 'Channel A',
        data: this.modbuspeed,
        tooltip: {
          valueSuffix: ' RPM'
      },
        yAxis: 0,
        dial: {
          radius: '100%',
          backgroundColor: 'red',
          baseWidth: 12,
          baseLength: '0%',
          rearLength: '0%'
      },

      pivot: {
        backgroundColor: 'gray',
        radius: 6
    },

      dataLabels: {
        format: '{y}',
        borderWidth: 0,
        color: (
            Highcharts.defaultOptions.title &&
            Highcharts.defaultOptions.title.style &&
            Highcharts.defaultOptions.title.style.color
        ) || '#333333',
        style: {
            fontSize: '16px',
        }
    },

    }, 
  ]
};
public powerfactor:any={
    chart: {
        type: 'spline',
        height: 230,
        width:385,
        backgroundColor: 'var(--chart-backgroundColor)',
    },
    credits: {
      enabled: false
      },
      legend: {
        enabled: false
     },
    
    title: {
        text: 'Vibration Chart',


        align: 'left',
        style: {
          color: 'var(--chart-weather)',
       }
    },
    xAxis: {
       categories: this.modbusdate,
      min: 0,
      title: {
          text: 'Time',
          align: 'high',
          style: {
            color:'var(--chart-weathers)'
          }
      },
      labels: {
          style: {
            color:'var(--chart-weathers)'
          }
      },
      },
    yAxis: {
      min: 0,
      max: 50,
      tickInterval: 5,
        title: {
            text: 'Vibration in mm/s',
            style: {
            color:'var(--chart-weathers)'
            }
        },
        labels: {
          style: {
              fontSize: '14px',
              color:'var(--chart-weathers)'
          }
      },
        minorGridLineWidth: 0,
        gridLineWidth: 0,
        alternateGridColor: null,  
    },
 
    plotOptions: {
        spline: {
            lineWidth: 4,
            states: {
                hover: {
                    lineWidth: 5
                }
            },
            marker: {
                enabled: false
            },

        }
    },
    series: [{
        name: 'value',

data:[this.modbusvibration],

tooltip: {
  valueSuffix: 'mm/s'
},
    },

  ],
    navigation: {
        menuItemStyle: {
            fontSize: '10px'
        }
}
};
exportexcel3(){
  const s3 = new AWS.S3({
    accessKeyId: "",
    secretAccessKey: "",
   });
 const params = {
  // Bucket: "monitoringenergy",     //emsiotmumbai
  Bucket: "emsiotmumbai", 
  Key: "energy",
  
   };
 return new Promise((resolve, reject) => {
   s3.createBucket({ 
      Bucket: "emsiot",
  },  () => {
      s3.getObject(params,(err, data) => {
          if (err) {
              reject(err);
          } else {

             let getvalues:any =data.Body;
             let stringgetvalues =getvalues.toString('utf-8')
             const jsonObject = JSON.parse(stringgetvalues);
             const datar = jsonObject["$unknown"][0].Data;
             const datardate = jsonObject["$unknown"][0].DT;
                this.modbus=datar;
                // console.log(this.modbus)
                let modbusdatetarray=[datardate]
                // console.log(modbusdatetarray)
                this.modbusdate=modbusdatetarray   //date
                // console.log()
                // console.log( this.modbusdate);
                // console.log(typeof this.modbusdate);
           


                const dataArray = this.modbus;
                const dataArrayfwf = JSON.parse(this.modbus);

                const firstValue1 = dataArrayfwf[0];  //voltage
                let modbuvoltagearray=[firstValue1]
                this.modbusvoltage=modbuvoltagearray


                const firstValue2 = dataArrayfwf[1];   //current
                let modbuscurrentarray=[firstValue2]
                this.modbuscurrent=modbuscurrentarray;

                const firstValue3 = dataArrayfwf[2];  //powerfactor 
                let modbuspowerarray=[firstValue3];
                let x:any=modbuspowerarray;
                let y:any=100;
                let z:any =x/y
                this.modbuspowerfactor=z;

                const firstValue4 = dataArrayfwf[3];    //frequency
                let modbusfrequencyarray=[firstValue4];
                this.modbusfrequency=modbusfrequencyarray
 
    
                const firstValue5 = dataArrayfwf[4];   //speed
                let modbuspeedarray=[firstValue5]
                this.modbuspeed=modbuspeedarray

                const firstValue6 = dataArrayfwf[5];  //humidity
                let modbushumidityarray=[firstValue6]
                this.modbushumidity=modbushumidityarray
                                
                const firstValue7 = dataArrayfwf[6];   //noise
                let modbusnoisearray=[firstValue7]
                this.modbusnoise=modbusnoisearray;

                const firstValue8 = dataArrayfwf[7];   //vibration
                let modbusvibrationarray=[firstValue8]
                this.modbusvibration=modbusvibrationarray;

                const firstValue9 = dataArrayfwf[8];   //temperature
                let modbustemperaturearray=[firstValue9]
                this.modbustemperature=modbustemperaturearray;
     
                 let voltage:any=this.modbusvoltage    //power
                 let current:any=this.modbuscurrent
                 let power:any=1.732*voltage*current*0.86
                 let roundedValue = parseInt(power.toFixed(0).slice(0, -3));
                 this.modbuspower=roundedValue




                 this.handleupdates4();
                 this.convertTimestamps();
                 this.gettemperatureColor();
                 this.getvoltageColor();
                 this.getpowerfactor();
                 this.getcurrent();
                 this.getnoise();
                 this.getvibration();
                 this.getpower()
                 


            };
          }
      )});
       } );
};
convertTimestamps(){
  this.timeStrArray = this.modbusdate.map((timestamp: any) => {
    const dateObj = new Date(timestamp * 1000);
    let finaldate= dateObj.toLocaleTimeString([], { hour12: false });
    this.modbusdate1=finaldate
    // console.log(this.modbusdate1)
    // console.log(typeof this.modbusdate1)

  });
};
gettemperatureColor() {
  if (this.modbustemperature >= 0&& this.modbustemperature <= 100) {
    return '#4CC45A';
  } else if (this.modbustemperature>= 101) {
    return 'red';
  } 

  else {
    return 'black';
  }
}
getvoltageColor() {
  if (this.modbusvoltage >= 3201 && this.modbusvoltage <= 3300) {
    return '#4CC45A';
  } else if (this.modbusvoltage>= 3100 && this.modbusvoltage<= 3200) {
    return 'orange';
  } else if (this.modbusvoltage>= 3301 && this.modbusvoltage<= 3400) {
    return 'orange';
  } else if (this.modbusvoltage >= 3000 && this.modbusvoltage <= 3100) {
    return 'red';
  }else if (this.modbusvoltage >= 3401 && this.modbusvoltage <= 3500) {
    return 'red';
  } else {
    return 'black';
  }
}
getpowerfactor() {
  if (this.modbuspowerfactor >=81/100 && this.modbuspowerfactor <= 100/100) {
    return '#4CC45A';
  } else if (this.modbuspowerfactor>= 71/100&& this.modbuspowerfactor<= 80/100) {
    return 'orange';
  } else if (this.modbuspowerfactor>= 60/100&& this.modbuspowerfactor<= 70/100) {
    return 'red';
  }

  else {
    return 'black';
  }
}
getcurrent() {
  if (this.modbuscurrent >=200 && this.modbuscurrent <= 250) {
    return '#4CC45A';
  } else if (this.modbuscurrent>= 251&& this.modbuscurrent<= 280) {
    return 'orange';
  } else if (this.modbuscurrent>= 281&& this.modbuscurrent<= 315) {
    return 'red';
  }

  else {
    return 'black';
  }
}
getnoise() {
  if (this.modbusnoise >=81 && this.modbusnoise <= 130) {
    return '#4CC45A';
  } else if (this.modbusnoise>=131) {
    return 'red';
  } 

  else {
    return 'black';
  }
}
getvibration() {
  if (this.modbusvibration >= 4 && this.modbusvibration <= 20) {
    return '#4CC45A';
  } else if (this.modbusvibration>=21 ) {
    return 'red';
  } 

  else {
    return 'black';
  }
}
getpower() {
  if (this.modbuspower >= 0&& this.modbuspower <= 1548) {
    return '#4CC45A';
  } else if (this.modbuspower>= 1548) {
    return 'red';
  } 

  else {
    return 'black';
  }
}

handleupdates4(){

  const newDatas3 = this.modbusvibration;
  const seriesDatas3 = this.powerfactor.series[0].data.concat(newDatas3);
  this.powerfactor.series[0].data = seriesDatas3.slice(-100);
  const newData3 = this.modbusdate1;
  const seriesData3 = this.powerfactor.xAxis.categories.concat(newData3);
  this.powerfactor.xAxis.categories= seriesData3.slice(-100);


  const newData = this.modbustemperature;
  const seriesData = this.temperature.series[0].data.concat(newData);
  this.temperature.series[0].data = seriesData.slice(-10);
  const newData1 = this.modbusdate1;
  const seriesData1 = this.temperature.xAxis.categories.concat(newData1);
  this.temperature.xAxis.categories= seriesData1.slice(-10);


  this.gaugeOptions1.series[0] = {

    data: this.modbuspeed
  };
  this.voltagechart.series[0] = {

    data: this.modbusvoltage
  };
  this.Speeedometer1.series[0] = {

    data: this.modbuscurrent
  };

  this.updateFlag = true;
};
}