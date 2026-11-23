import { Component, inject, signal } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { TravelConfig } from "@core/config/travels";
import { ArticelComponent } from "@features/article/article.component";
import { ConfigService } from "@features/services/config.service";
import { MarkdownParser, ParsedMarkdown } from "@features/services/markdown-parser.service";

@Component({
    selector: 'page-travel',
    templateUrl: 'travel.component.html',
    styleUrl: 'travel.component.scss',
    imports: [
        ArticelComponent
    ]
})
export class TravelPage {
    private configService = inject(ConfigService);
    private markdownParser = inject(MarkdownParser);
    private route = inject(ActivatedRoute);

    currentTravel = signal<TravelConfig | undefined>(undefined);
    markdownConfig = signal<ParsedMarkdown | null>(null);

    isViewerOpen = signal<boolean>(false);
    activeImageIdx = signal<number>(0);

    constructor() {
        this.route.paramMap.subscribe(params => {
            const url = params.get('url');

            const travel = this.configService.travels().find(p => p.path === url);

            this.currentTravel.set(travel);
        });

        this.configService.getMDFile(this.currentTravel()?.content || "").subscribe((res) => {
            this.markdownConfig.set(this.markdownParser.parse(res));
        });
    }
}