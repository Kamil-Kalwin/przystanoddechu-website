import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { forkJoin, map, Observable, of, tap } from 'rxjs';
import { ServiceConfig } from '@core/config/services';
import { TravelConfig } from '@core/config/travels';
import { LibraryConfig } from '@core/config/library';
import { GalleryImageConfig } from '@core/config/gallery';

@Injectable({
    providedIn: 'root'
})
export class ConfigService {
    private http = inject(HttpClient);

    loaded = signal(false);
    services = signal<ServiceConfig[]>([]);
    travels = signal<TravelConfig[]>([]);
    library = signal<LibraryConfig[]>([]);
    gallery = signal<GalleryImageConfig[]>([]);

    loadConfigs(): Observable<void> {
        if (this.loaded()) return of();

        return forkJoin({
            services: this.getServicesConfig(),
            travels: this.getTravelsConfig(),
            library: this.getLibraryConfig(),
            gallery: this.getGalleryConfig()
        })
        .pipe(
            tap(configs => {
                this.services.set(configs.services);
                this.travels.set(configs.travels);
                this.library.set(configs.library.sort((a, b) => (a.date < b.date) ? 1 : -1));
                this.gallery.set(configs.gallery);
                this.loaded.set(true);
            }),
            map(() => undefined)
        );
    }

    getServicesConfig(): Observable<ServiceConfig[]> {
        return this.http.get<ServiceConfig[]>(`assets/config/services/_config.json`);
    }

    getTravelsConfig(): Observable<TravelConfig[]> {
        return this.http.get<TravelConfig[]>(`assets/config/travels/_config.json`);
    }

    getLibraryConfig(): Observable<LibraryConfig[]> {
        return this.http.get<LibraryConfig[]>(`assets/config/library/_config.json`);
    }

    getGalleryConfig(): Observable<GalleryImageConfig[]> {
        return this.http.get<GalleryImageConfig[]>(`assets/config/_config_gallery.json`);
    }

    getMDFile(path: string): Observable<string> {
        return this.http.get(`assets/config/` + path, { responseType: 'text' });
    }
}