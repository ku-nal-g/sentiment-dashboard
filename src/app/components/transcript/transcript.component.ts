import { Component, OnInit } from '@angular/core';
import { BotService } from 'src/app/services/bot.service';

@Component({
  selector: 'app-transcript',
  templateUrl: './transcript.component.html',
  styleUrls: ['./transcript.component.scss']
})
export class TranscriptComponent implements OnInit {

  queryData: any = [];

  datatoBindForBot: any = [];

  constructor(private _botService: BotService) { }

  ngOnInit(): void {
    this.queryData = this._botService.getBotQuery();
    let i = 0;
    const tm: any = setInterval(() => {
      this.datatoBindForBot.push(this.queryData[i++]);
      if (i === this.queryData.length) clearInterval(tm);
    }, 2000);
  }
  trackByFn(index: any, item:any) {
    return item.id;
  }
}
