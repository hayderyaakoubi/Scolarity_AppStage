package scolarite.Controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;


import scolarite.Models.Etudiants;
import scolarite.Services.EtudiantService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
@RestController
@CrossOrigin("*")
@RequestMapping("/Etudiant")
public class EtudiantController {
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
	EtudiantService etudiantservice;
	
	// Add Etudiant
	@PostMapping("/Ajout")
	public Etudiants Ajout(@RequestBody Etudiants etudiant) {
		String encodedPassword = encodePassword(etudiant.getPassword());
        System.out.println("/**************** Mot de passe crypté : " + encodedPassword);
        etudiant.setPassword(encodedPassword);
		return etudiantservice.Ajout(etudiant);
	}
	
	// Get ETudiants
	@GetMapping("/Afficher")
	public List<Etudiants> ListEtudiants(){
		List<Etudiants> etudiants=etudiantservice.Afficher();
		return etudiants;
		
	}
	@GetMapping("/login/{cin}/{mdp}")
	public Etudiants login(@PathVariable("cin") String cin,@PathVariable("mdp") String mdp) {
		Etudiants data=null;
		System.out.println("Num Cin "+cin);
		Etudiants result=etudiantservice.login(cin);
		if(result!=null) {
			if(result.getPassword().equals(mdp)) {
				
			System.out.println("Etudiant OK Nom "+result.getNometudiant());
			 data=result;
			}
			else {
				System.out.println("Password incorrect "+mdp);
			}
			
		}
		else {
			System.out.println("Etudiant notOK ***** ");
		}
		/*String mdpUser = etudiant.getPassword();// Mot de passe saisie par User
		System.out.println("MDDDP == "+mdpUser);
		
		Etudiants data=null;
	        if(result!=null) {	
	        	
	        	String mdpTab = result.getPassword();
				// vérification si les 2 password sont identique ou nn
				 boolean isVerif = isPasswordMatch(mdpUser, mdpTab);
				 if(isVerif)
	        	{
					 data=result;
					 System.out.println("Les mots de passe "+ mdpUser+ " et "+ result.getPassword()+" ::::: correspondent : " + isVerif);}
				 else {
					 System.out.println("Mot de passe incorrect "+isVerif);
					 }
	        	
	        }*/
	        
		return data;
	}
}
