import { Component, computed, inject, signal } from "@angular/core";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { LibraryConfig } from "@core/config/library";
import { ArticelComponent } from "@features/article/article.component";
import { ConfigService } from "@features/services/config.service";
import { MarkdownParser, ParsedMarkdown } from "@features/services/markdown-parser.service";
import { SvgIconComponent } from "@features/svg-icon/svg-icon.component";

@Component({
    selector: 'page-blog',
    templateUrl: 'blog.component.html',
    styleUrl: 'blog.component.scss',
    imports: [
        ArticelComponent,
        SvgIconComponent,
        RouterLink
    ]
})
export class BlogPage {
    private configService = inject(ConfigService);
    private markdownParser = inject(MarkdownParser);
    private route = inject(ActivatedRoute);

    currentBlog = signal<LibraryConfig | undefined>(undefined);
    markdownConfig = signal<ParsedMarkdown | null>(null);

    isViewerOpen = signal<boolean>(false);
    activeImageIdx = signal<number>(0);

    constructor() {
        this.route.paramMap.subscribe(params => {
            const url = params.get('url');

            const travel = this.configService.library().find(p => p.path === url);

            this.currentBlog.set(travel);

            this.configService.getMDFile(this.currentBlog()?.content || "").subscribe((res) => {
                this.markdownConfig.set(this.markdownParser.parse(res));
            });
        }); 
    }

    getNextPost = computed(() => {
        const id = this.configService.library().findIndex((post) => post.path === this.currentBlog()?.path);

        if (id + 1 < this.configService.library().length) {
            return this.configService.library()[id+1];
        }

        return;
    })

    getPrevPost = computed(() => {
        const id = this.configService.library().findIndex((post) => post.path === this.currentBlog()?.path);
        if (id - 1 >= 0) {
            return this.configService.library()[id-1];
        }

        return;
    })
}