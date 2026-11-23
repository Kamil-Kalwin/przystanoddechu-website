import { KeyValuePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ServicesTypeConfigData } from '@core/config/services';
import { ConfigService } from '@features/services/config.service';

@Component({
    selector: 'page-services',
    templateUrl: './services.component.html',
    styleUrl: './services.component.scss',
    imports: [
        KeyValuePipe
    ],
})
export class ServicesPage {
    private configService = inject(ConfigService)
    readonly ServicesTypes = ServicesTypeConfigData;

    servicesByServiceType(type: any) {
        return this.configService.services().filter((service) => service.serviceType == type);
    }
}
