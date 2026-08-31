export interface NavUrl {
  baseRouteName: string;
  baseRoutePath: string;
  subRoutes?: {
    name: string;
    path: string;
  }[];
}
