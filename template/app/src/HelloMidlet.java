import javax.microedition.lcdui.Alert;
import javax.microedition.lcdui.AlertType;
import javax.microedition.lcdui.Display;
import javax.microedition.midlet.MIDlet;
import javax.microedition.midlet.MIDletStateChangeException;

public class HelloMidlet extends MIDlet {
  @Override
  protected void startApp() throws MIDletStateChangeException {
    Display.getDisplay(this)
        .setCurrent(new Alert("<INFO>", "Welcome to J2ME development!", null, AlertType.INFO));
  }

  @Override
  protected void pauseApp() {}

  @Override
  protected void destroyApp(boolean b) throws MIDletStateChangeException {}
}
