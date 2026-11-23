import { Component, input, signal } from "@angular/core";
import { ArticleBlock, ViewerImage } from "@features/services/markdown-parser.service";
import { ImageViewerComponent } from "@features/image-viewer/image-viewer.component";
import { SafeUrlPipe } from "@features/pipes/safe-url.pipe";

@Component({
    selector: 'app-article',
    templateUrl: 'article.component.html',
    styleUrl: 'article.component.scss',
    imports: [ImageViewerComponent, SafeUrlPipe]
})
export class ArticelComponent {
    contentBlocks = input<ArticleBlock[]>([]);
    viewerImages = input<ViewerImage[]>([]);

    isViewerOpen = signal<boolean>(false);
    activeImageIdx = signal<number>(0);

    openImage(idx: number) {
        this.isViewerOpen.set(true);
        this.activeImageIdx.set(idx);
    }

    close() {
        this.isViewerOpen.set(false);
    }
}