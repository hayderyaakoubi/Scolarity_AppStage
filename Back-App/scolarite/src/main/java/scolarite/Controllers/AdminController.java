package scolarite.Controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import scolarite.Models.Admin;
import scolarite.Models.Etudiants;
import scolarite.Services.AdminService;

@RestController
@CrossOrigin("*")
@RequestMapping("/Admin")
public class AdminController {

	// Fonction pour crypter password
		public static String encodePassword(String password) {
	        BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();
	        return passwordEncoder.encode(password);
	    }
		// Fonction pour décryptage
		public static boolean isPasswordMatch(String rawPassword, String encodedPassword) {
	        BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();
	        return passwordEncoder.matches(rawPassword, encodedPassword);
	    }
	@Autowired
	AdminService adminservice;
	
	// Add Etudiant
	@PostMapping("/Ajout")
	public Admin Ajout(@RequestBody Admin admin) {
		String mdp = encodePassword(admin.getPassword());
		admin.setPassword(mdp);
		return adminservice.Ajout(admin);
	}
	
	// Get ETudiants
	@GetMapping("/Afficher")
	public List<Admin> ListEtudiants(){
		List<Admin> admins=adminservice.Afficher();
		return admins;
		
	}
	@GetMapping("/login/{email}/{mdp}")
	public Admin login(@PathVariable("email") String email,@PathVariable("mdp") String mdp) {
		 Admin data=null;
		
		
		 Admin result=adminservice.login(email);
		 
		
		if(result!=null) {	
			
			// vérification si les 2 password sont identique ou nn
			
			 if(result.getPassword().equals(mdp))
	        	{
					 data=result;
					 System.out.println("Les mots de passe "+ mdp+ " et "+ result.getPassword()+" ::::: correspondent : " );
					 }
				 else {
					 System.out.println("Mot de passe incorrect "+mdp);
					 }
		 }
		return data;
	}
}
