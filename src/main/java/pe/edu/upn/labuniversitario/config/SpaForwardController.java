package pe.edu.upn.labuniversitario.config;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class SpaForwardController {

    @GetMapping({"/login", "/panel", "/reservas/nueva", "/incidencias"})
    String forwardAngularRoutes() {
        return "forward:/index.html";
    }
}
