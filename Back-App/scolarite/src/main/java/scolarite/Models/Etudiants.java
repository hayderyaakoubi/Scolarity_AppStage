package scolarite.Models;


import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Etudiants {

	 @Id
	 @GeneratedValue(strategy =  GenerationType.IDENTITY)
	 int id;
	 
	 String nometudiant,Classe,Cycle,Specialite,password,numCin;
	
	public int getId() {
		return id;
	}

	public void setId(int id) {
		this.id = id;
	}

	 
	

	

	public String getNumCin() {
		return numCin;
	}

	public void setNumCin(String numCin) {
		this.numCin = numCin;
	}

	public String getNometudiant() {
		return nometudiant;
	}

	public void setNometudiant(String nometudiant) {
		this.nometudiant = nometudiant;
	}

	public String getClasse() {
		return Classe;
	}

	public void setClasse(String classe) {
		Classe = classe;
	}

	public String getCycle() {
		return Cycle;
	}

	public void setCycle(String cycle) {
		Cycle = cycle;
	}

	public String getSpecialite() {
		return Specialite;
	}

	public void setSpecialite(String specialite) {
		Specialite = specialite;
	}

	

	public String getPassword() {
		return password;
	}

	public void setPassword(String password) {
		this.password = password;
	}
	
	 
}
