gdjs.Untitled_32scene2Code = {};
gdjs.Untitled_32scene2Code.localVariables = [];
gdjs.Untitled_32scene2Code.idToCallbackMap = new Map();
gdjs.Untitled_32scene2Code.GDNewTextInputObjects1= [];
gdjs.Untitled_32scene2Code.GDNewTextInputObjects2= [];
gdjs.Untitled_32scene2Code.GDBlueButtonObjects1= [];
gdjs.Untitled_32scene2Code.GDBlueButtonObjects2= [];
gdjs.Untitled_32scene2Code.GDNewTextInput2Objects1= [];
gdjs.Untitled_32scene2Code.GDNewTextInput2Objects2= [];
gdjs.Untitled_32scene2Code.GDNewTextObjects1= [];
gdjs.Untitled_32scene2Code.GDNewTextObjects2= [];


gdjs.Untitled_32scene2Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("BlueButton"), gdjs.Untitled_32scene2Code.GDBlueButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32scene2Code.GDBlueButtonObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32scene2Code.GDBlueButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32scene2Code.GDBlueButtonObjects1[k] = gdjs.Untitled_32scene2Code.GDBlueButtonObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32scene2Code.GDBlueButtonObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewText"), gdjs.Untitled_32scene2Code.GDNewTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewTextInput"), gdjs.Untitled_32scene2Code.GDNewTextInputObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewTextInput2"), gdjs.Untitled_32scene2Code.GDNewTextInput2Objects1);
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(gdjs.evtTools.common.toNumber((( gdjs.Untitled_32scene2Code.GDNewTextInputObjects1.length === 0 ) ? "" :gdjs.Untitled_32scene2Code.GDNewTextInputObjects1[0].getBehavior("Text").getText())));
}
{runtimeScene.getGame().getVariables().getFromIndex(1).setNumber(gdjs.evtTools.common.toNumber((( gdjs.Untitled_32scene2Code.GDNewTextInput2Objects1.length === 0 ) ? "" :gdjs.Untitled_32scene2Code.GDNewTextInput2Objects1[0].getBehavior("Text").getText())));
}
{for(var i = 0, len = gdjs.Untitled_32scene2Code.GDNewTextObjects1.length ;i < len;++i) {
    gdjs.Untitled_32scene2Code.GDNewTextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber() * runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber() - 3));
}
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Untitled_32scene2Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Untitled_32scene2Code.GDNewTextInputObjects1.length = 0;
gdjs.Untitled_32scene2Code.GDNewTextInputObjects2.length = 0;
gdjs.Untitled_32scene2Code.GDBlueButtonObjects1.length = 0;
gdjs.Untitled_32scene2Code.GDBlueButtonObjects2.length = 0;
gdjs.Untitled_32scene2Code.GDNewTextInput2Objects1.length = 0;
gdjs.Untitled_32scene2Code.GDNewTextInput2Objects2.length = 0;
gdjs.Untitled_32scene2Code.GDNewTextObjects1.length = 0;
gdjs.Untitled_32scene2Code.GDNewTextObjects2.length = 0;

gdjs.Untitled_32scene2Code.eventsList0(runtimeScene);
gdjs.Untitled_32scene2Code.GDNewTextInputObjects1.length = 0;
gdjs.Untitled_32scene2Code.GDNewTextInputObjects2.length = 0;
gdjs.Untitled_32scene2Code.GDBlueButtonObjects1.length = 0;
gdjs.Untitled_32scene2Code.GDBlueButtonObjects2.length = 0;
gdjs.Untitled_32scene2Code.GDNewTextInput2Objects1.length = 0;
gdjs.Untitled_32scene2Code.GDNewTextInput2Objects2.length = 0;
gdjs.Untitled_32scene2Code.GDNewTextObjects1.length = 0;
gdjs.Untitled_32scene2Code.GDNewTextObjects2.length = 0;


return;

}

gdjs['Untitled_32scene2Code'] = gdjs.Untitled_32scene2Code;
