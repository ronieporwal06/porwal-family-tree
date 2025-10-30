import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';

import OrgChart from "@balkangraph/orgchart.js";

@Component({
	selector: 'app-family-history',
	templateUrl: './family-history.component.html',
	styleUrls: ['./family-history.component.scss']
})
export class FamilyHistoryComponent implements OnInit {
	isBrowser;

	familyMembersData: Array<any> = [
		// { id: 1, tags: ["yellow"], img: 'https://cdn.balkan.app/shared/1.jpg' },
		// { id: 2, pid: 1, tags: ["orangeEdge"], img: 'https://cdn.balkan.app/shared/2.jpg' }, // като го няма този,  4 няма чилдръни
		// { id: 3, pid: 1, tags: ["orange"], img: 'https://cdn.balkan.app/shared/3.jpg' },
		// { id: 4, pid: 1, tags: ["orange", "minimized"], img: 'https://cdn.balkan.app/shared/4.jpg' },
		// { id: 5, pid: 1, tags: ["orange", "minimized"], img: 'https://cdn.balkan.app/shared/5.jpg' },
		// { id: 6, pid: 1, tags: ["orange", "minimized"], img: 'https://cdn.balkan.app/shared/6.jpg' },
		// { id: 7, pid: 1, tags: ["orange", "minimized"], img: 'https://cdn.balkan.app/shared/7.jpg' },

		// { id: 8, pid: 1, tags: ["orange", "minimized"], img: 'https://cdn.balkan.app/shared/8.jpg' },
		// { id: 9, pid: 1, tags: ["orange", "minimized"], img: 'https://cdn.balkan.app/shared/9.jpg' },

		// { id: 10, pid: 1, tags: ["orange", "minimized"], img: 'https://cdn.balkan.app/shared/10.jpg' },
		// { id: 11, pid: 1, tags: ["orange", "minimized"], img: 'https://cdn.balkan.app/shared/11.jpg' },
		// { id: 12, pid: 1, tags: ["orange", "minimized"], img: 'https://cdn.balkan.app/shared/12.jpg' },
		// { id: 13, pid: 1, tags: ["orange", "minimized"], img: 'https://cdn.balkan.app/shared/13.jpg' },
		// { id: 14, pid: 1, tags: ["orange", "minimized"], img: 'https://cdn.balkan.app/shared/14.jpg' },
		// { id: 15, pid: 1, tags: ["orange", "minimized"], img: 'https://cdn.balkan.app/shared/15.jpg' },
		// { id: 16, pid: 1, tags: ["orangeEdge"], img: 'https://cdn.balkan.app/shared/16.jpg' },

		// { id: 17, pid: 2, tags: ["blueEdge"], img: 'https://cdn.balkan.app/shared/11.jpg' },
		// { id: 18, pid: 2, tags: ["blue"], img: 'https://cdn.balkan.app/shared/2.jpg' },
		// { id: 19, pid: 2, tags: ["blue", "minimized"], img: 'https://cdn.balkan.app/shared/3.jpg' },
		// { id: 20, pid: 2, tags: ["blue", "minimized"], img: 'https://cdn.balkan.app/shared/4.jpg' },
		// { id: 21, pid: 2, tags: ["blue", "minimized"], img: 'https://cdn.balkan.app/shared/5.jpg' },
		// { id: 22, pid: 2, tags: ["blue", "minimized"], img: 'https://cdn.balkan.app/shared/6.jpg' },
		// { id: 23, pid: 2, tags: ["blue", "minimized"], img: 'https://cdn.balkan.app/shared/7.jpg' },
		// { id: 24, pid: 2, tags: ["blue", "minimized"], img: 'https://cdn.balkan.app/shared/8.jpg' },
		// { id: 25, pid: 2, tags: ["blue", "minimized"], img: 'https://cdn.balkan.app/shared/9.jpg' },
		// { id: 26, pid: 2, tags: ["blueEdge"], img: 'https://cdn.balkan.app/shared/10.jpg' },

		// { id: 27, pid: 16, tags: ["blueEdge"], img: 'https://cdn.balkan.app/shared/13.jpg' },
		// { id: 28, pid: 16, tags: ["blue"], img: 'https://cdn.balkan.app/shared/4.jpg' },
		// { id: 29, pid: 16, tags: ["blue", "minimized"], img: 'https://cdn.balkan.app/shared/5.jpg' },
		// { id: 30, pid: 16, tags: ["blue", "minimized"], img: 'https://cdn.balkan.app/shared/6.jpg' },
		// { id: 31, pid: 16, tags: ["blue", "minimized"], img: 'https://cdn.balkan.app/shared/7.jpg' },
		// { id: 32, pid: 16, tags: ["blue", "minimized"], img: 'https://cdn.balkan.app/shared/8.jpg' },
		// { id: 33, pid: 16, tags: ["blue", "minimized"], img: 'https://cdn.balkan.app/shared/9.jpg' },
		// { id: 34, pid: 16, tags: ["blue", "minimized"], img: 'https://cdn.balkan.app/shared/1.jpg' },
		// { id: 35, pid: 16, tags: ["blue", "minimized"], img: 'https://cdn.balkan.app/shared/2.jpg' },
		// { id: 36, pid: 16, tags: ["blueEdge"], img: 'https://cdn.balkan.app/shared/14.jpg' },
		{ id: 1, name: "Pradhuman Singh", title: "CEO", img: "./assets/images/user/avatar-family.png" },
		{ id: 2, pid: 1, name: "Ronie Porwal", title: "Sales Manager", img: "./assets/images/user/avatar-man.png" },
		{ id: 3, pid: 1, name: "Akshita Babel", title: "Dev Manager", img: "./assets/images/user/avatar-woman.png" },
		{ id: 4, pid: 2, name: "Shashank Singh", title: "Sales", img: "./assets/images/user/avatar-man.png" },
		{ id: 5, pid: 2, name: "Vijay Godara", title: "Sales", img: "./assets/images/user/avatar-woman.png" },
		{ id: 6, pid: 3, name: "Sarthak Srivastava", title: "Developer", img: "./assets/images/user/avatar-man.png" },
		{ id: 7, pid: 3, name: "Naveen Lawaniya", title: "Developer", img: "./assets/images/user/avatar-woman.png" }
	];

	constructor(
		@Inject(PLATFORM_ID) private platformId,
		@Inject(DOCUMENT) private document
	) {
		this.isBrowser = isPlatformBrowser(platformId);
	}

	ngOnInit(): void {
		if (this.isBrowser) {
			this.genrateChart();
		}
	}

	// | "" | "" | "" | "" | "" |
	genrateChart() {
		const tree = document.getElementById('tree');
		if (tree) {
			var chart = new OrgChart(tree, {
				mouseScrool: OrgChart.none,
				template: "polina", // rony | polina | diva | deborah
				mode: "dark",
				enableDragDrop: false,
				lazyLoading: true,
				siblingSeparation: 6,
				nodeBinding: {
					imgs: "img",
					// description: "description",
					field_0: "name",
					field_1: "title",
					img_0: "img",
				},
				nodeMenu: {
					details: { text: "Details" }
				},
			});

			chart.load(
				this.familyMembersData
			);
		}
	}

}
