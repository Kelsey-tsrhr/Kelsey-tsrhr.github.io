import type { SiteConfig, NavBarConfig, ProfileConfig, LicenseConfig, ExpressiveCodeConfig } from './types/config';
export const siteConfig: SiteConfig = {
 title: 'Yuhan Pan', subtitle: 'Computer Vision · Assistive Navigation · Embodied Intelligence', lang: 'en', themeColor: {hue:250,fixed:false},
 banner:{enable:true,src:'/images/sundial-cover.webp',position:'center',credit:{enable:false,text:'',url:''}},
 toc:{enable:true,depth:2},favicon:[]
};
export const navBarConfig: NavBarConfig = {links:[
 {name:'Home',url:'/'},{name:'Research',url:'/research/'},{name:'Projects',url:'/projects/'},{name:'About Me',url:'/about/'}
]};
export const profileConfig: ProfileConfig = {avatar:'/images/yuhan-avatar.webp',name:'Yuhan Pan',bio:'Computer Science and Technology · SUSTech',links:[]};
export const licenseConfig: LicenseConfig = {enable:false,name:'CC BY-NC-SA 4.0',url:'https://creativecommons.org/licenses/by-nc-sa/4.0/'};
export const expressiveCodeConfig: ExpressiveCodeConfig = {theme:'github-dark'};
