import { Component, inject } from '@angular/core';
import { ConfigService } from '@features/services/config.service';

@Component({
    selector: 'page-services',
    templateUrl: './services.component.html',
    styleUrl: './services.component.scss',
    imports: [],
})
export class ServicesPage {
    private configService = inject(ConfigService);
    readonly Services = this.configService.services();
}
