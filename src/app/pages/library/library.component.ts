import { Component, inject } from '@angular/core';
import { ConfigService } from '@features/services/config.service';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'page-library',
    templateUrl: './library.component.html',
    styleUrl: './library.component.scss',
    imports: [RouterLink],
})
export class LibraryPage {
    private configService = inject(ConfigService);
    readonly Library = this.configService.library();
}
