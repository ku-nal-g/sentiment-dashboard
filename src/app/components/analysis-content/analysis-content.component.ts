import { Component, OnInit, ViewChild } from "@angular/core";

import {
  ChartComponent,
  ApexAxisChartSeries,
  ApexChart,
  ApexXAxis,
  ApexDataLabels,
  ApexStroke,
  ApexMarkers,
  ApexYAxis,
  ApexGrid,
  ApexTitleSubtitle,
  ApexLegend
} from "ng-apexcharts";

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  stroke: ApexStroke;
  dataLabels: ApexDataLabels;
  markers: ApexMarkers;
  tooltip: any; // ApexTooltip;
  yaxis: ApexYAxis;
  grid: ApexGrid;
  legend: ApexLegend;
  title: ApexTitleSubtitle;
};
import { BotService } from "src/app/services/bot.service";

@Component({
  selector: 'app-analysis-content',
  templateUrl: './analysis-content.component.html',
  styleUrls: ['./analysis-content.component.scss']
})
export class AnalysisContentComponent implements OnInit {

  transcriptData: any = [];

  accuracyArray: any = [];
  responseTime: any = [];
  speechRate: any = [];

  wordCloudData: any = [];

  // wordCloudData = [
  //   "Hello", "world", "normally", "you", "want", "more", "words",
  //   "than", "this"]
  //   .map(function (d) {
  //     return { text: d, value: 10 + Math.random() * 90 };
  //   });

  wordCloudFontSize: any = [];

  size: any


  @ViewChild("chart") chart!: ChartComponent;
  public chartOptions: Partial<ChartOptions>;

  constructor(private _botService: BotService) {
    this.transcriptData = this._botService.getBotQuery();

    setTimeout(() => {
      this.wordCloudData = this.transcriptData.map((d: any) => {
        return { text: d.topics_covered, value: 10 + Math.random() * 90 };
      });
      this.wordCloudFontSize = (datum: any, index: number) => {
        return Math.round(5 + Math.random() * 80);
      };
    }, this.transcriptData.length * 2000);
    this.chartOptions = {
      series: [
        {
          name: "Session Duration",
          data: [45, 52, 38, 24, 33, 26, 21, 20, 6, 8, 15, 10]
        },
        {
          name: "Page Views",
          data: [35, 41, 62, 42, 13, 18, 29, 37, 36, 51, 32, 35]
        },
      ],
      chart: {
        height: 180,
        type: "line"
      },
      dataLabels: {
        enabled: false
      },
      legend: {
        tooltipHoverFormatter: function (val, opts) {
          return (
            val +
            " - <strong>" +
            opts.w.globals.series[opts.seriesIndex][opts.dataPointIndex] +
            "</strong>"
          );
        }
      },
      markers: {
        size: 0,
        hover: {
          sizeOffset: 6
        }
      },
      xaxis: {
        labels: {
          trim: false
        },
        categories: [
          "01 Jan",
          "02 Jan",
          "03 Jan",
          "04 Jan",
          "05 Jan",
          "06 Jan",
          "07 Jan",
          "08 Jan",
          "09 Jan",
          "10 Jan",
          "11 Jan",
          "12 Jan"
        ]
      },
      tooltip: {
        y: [
          {
            title: {
              formatter: function (val: string) {
                return val + " (mins)";
              }
            }
          },
          {
            title: {
              formatter: function (val: string) {
                return val + " per session";
              }
            }
          },
          {
            title: {
              formatter: function (val: any) {
                return val;
              }
            }
          }
        ]
      },
      grid: {
        borderColor: "#f1f1f1"
      }
    };
  }
  ngOnInit(): void {
    let i = 0;
    const tm: any = setInterval(() => {
      this.accuracyArray = [];
      this.responseTime = [];
      this.speechRate = [];
      this.accuracyArray.push(this.transcriptData[i].contextual_accuracy);
      this.responseTime.push(this.transcriptData[i].bot_response_time);
      this.speechRate.push(this.transcriptData[i].speech_rate);
      ++i;
      if (i === this.transcriptData.length) clearInterval(tm);
    }, 3000);
  }

  bookingHistory: any = [];

  getStatusClass(status: string) {
    switch (status) {
      case 'cancelled':
        return 'cancelled'

      case 'scheduled':
        return 'scheduled';

      case 'rescheduled':
        return 'rescheduled'

      default: return ''
    }
  }

}
