import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { EventsConfig } from '@core/config/events';
import { GalleryImageConfig } from '@core/config/gallery';
import { LibraryConfig } from '@core/config/library';
import { ServiceTypeConfig } from '@core/config/services';
import { TravelConfig } from '@core/config/travels';
import { forkJoin, map, Observable, of, tap } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class ConfigService {
    private http = inject(HttpClient);

    loaded = signal(false);
    services = signal<ServiceTypeConfig[]>([]);
    travels = signal<TravelConfig[]>([]);
    library = signal<LibraryConfig[]>([]);
    gallery = signal<GalleryImageConfig[]>([]);
    events = signal<EventsConfig | null>(null)

    loadConfigs(): Observable<void> {
        if (this.loaded()) return of();

        return forkJoin({
            services: this.getServicesConfig(),
            travels: this.getTravelsConfig(),
            library: this.getLibraryConfig(),
            gallery: this.getGalleryConfig(),
            events: this.getEventsConfig()
        })
        .pipe(
            tap(configs => {
                this.services.set(configs.services);
                this.travels.set(configs.travels);
                this.library.set(configs.library.sort((a, b) => (a.date < b.date) ? 1 : -1));
                this.gallery.set(configs.gallery);
                this.events.set(configs.events);
                this.loaded.set(true);
            }),
            map(() => undefined)
        );
    }

    getServicesConfig(): Observable<ServiceTypeConfig[]> {
        return this.http.get<ServiceTypeConfig[]>(`assets/config/services/_config.json`);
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

    getEventsConfig(): Observable<EventsConfig> {
        return this.http.get<EventsConfig>(`assets/config/_config_events.json`);
    }

    getMDFile(path: string): Observable<string> {
        return this.http.get(`assets/config/` + path, { responseType: 'text' });
    }
}