const{app,BrowserWindow,Menu,globalShortcut}=require('electron');const path=require('path');
app.commandLine.appendSwitch('ignore-gpu-blocklist');app.commandLine.appendSwitch('enable-gpu-rasterization');app.commandLine.appendSwitch('autoplay-policy','no-user-gesture-required');
function make(){Menu.setApplicationMenu(null);const w=new BrowserWindow({width:1280,height:720,fullscreen:true,backgroundColor:'#000',title:'Порт Закат',autoHideMenuBar:true,webPreferences:{backgroundThrottling:false}});
 w.loadFile(path.join(__dirname,'game','index.html'));
 w.webContents.on('before-input-event',(e,i)=>{if(i.type==='keyDown'&&i.key==='F11'){w.setFullScreen(!w.isFullScreen());e.preventDefault()}});}
app.whenReady().then(make);app.on('window-all-closed',()=>app.quit());
