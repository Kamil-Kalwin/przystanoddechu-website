import { Component, inject } from '@angular/core';
import { ConfigService } from '@features/services/config.service';

@Component({
    selector: 'page-travels',
    templateUrl: './travels.component.html',
    styleUrl: './travels.component.scss',
    imports: [],
})
export class TravelsPage {
    private configService = inject(ConfigService);
    readonly Travels = this.configService.travels();
}
