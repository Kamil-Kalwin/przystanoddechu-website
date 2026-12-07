import { Component, computed, inject, signal } from '@angular/core';
import { ImageViewerComponent } from '@features/image-viewer/image-viewer.component';
import { ConfigService } from '@features/services/config.service';

@Component({
    selector: 'page-gallery',
    templateUrl: './gallery.component.html',
    styleUrl: './gallery.component.scss',
    imports: [ImageViewerComponent],
})
export class GalleryPage {
    private readonly configService = inject(ConfigService);
    readonly GalleryImages = this.configService.gallery();

    readonly imageViewerImages = computed(() => {
        return this.configService.gallery().map((img) => ({
            src: 'gallery/' + img.image,
            author: img.author
        }))
    })

    isViewerOpen = signal<boolean>(false);
    activeIdx = signal<number>(0);

    onClose() {
        this.isViewerOpen.set(false);
    }

    openViewer(idx: number) {
        this.isViewerOpen.set(true);
        this.activeIdx.set(idx);
    }
}
